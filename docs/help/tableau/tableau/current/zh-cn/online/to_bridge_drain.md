---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b511271ce7c309ae07b679acc9ff4b7f7543d996eb9f52ce94b04ebf0c9a94d
title: 在关闭前排空 Linux 版 Bridge 客户端
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71297669423b1f9f6da7ca6d41ee65aecc5f0b34b45facc9eb18cf64df9bb6b3
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 在关闭前排空 Linux 版 Bridge 客户端

当您在容器或群集中运行 Linux 版 Tableau Bridge 时，请在停止客户端之前使用排空功能完成活动数据提取刷新。

排空是可选的。在 Bridge 客户端配置中将其启用。启用排空后，正常停止容器会通知客户端完成当前已发布数据源的数据提取工作，然后关闭，直至达到您设置的时间限制。强制停止（例如 `docker kill` 或 `SIGKILL`）不会排空。它会立即停止进程。

当启用排空且您发出正常停止命令时，客户端将进入排空状态，并立即停止接受、排队或计划任何新的数据提取刷新任务。客户端将继续处理当前正在进行或已在队列中的所有已发布数据源数据提取刷新。如果所有正在运行和排入队列的刷新在超时之前完成，则 Bridge 进程将立即退出。如果先达到超时时间，Bridge 将停止等待并退出。当时仍在运行的刷新不会完成，Tableau Cloud 会将其显示为失败，以便您可以重新运行。为了避免在关闭时刷新不完整，请将超时设置为长于您最长的典型刷新时间。

有关管理 Bridge 客户端和池的常规信息，请参见[管理池](https://help.tableau.com/current/online/zh-cn/to_bridge_manage.htm)。对于客户端问题，请参见 [Tableau Bridge 客户端问题故障排除](https://help.tableau.com/current/online/zh-cn/to_bridge_troubleshoot.htm)。

## 先决条件

排空 Bridge Linux 客户端需要：

- 在计算机或容器映像上运行 Bridge Linux 客户端。
- 对客户端配置 JSON 文件（`TabBridgeClientConfiguration.txt`，位于客户端的 Configuration 文件夹中）拥有写入权限。
- 通过您的容器运行时或编排器停止容器或 Pod（例如， `docker stop`、`podman stop`，或 Kubernetes pod deletion 或 scale-down）。
- 设置超过您配置的排空超时的容器停止超时（宽限期）。建议超出排空超时几分钟，以防止刷新中断。如果宽限期短于 `drainingTimeOutInSeconds`，运行时会在排空完成前强制停止容器，并取消任何正在运行的刷新。

## 排空客户端

### 步骤 1：启用排空并设置超时

1. 打开适用于您的部署的 Bridge Linux 客户端配置文件 (`TabBridgeClientConfiguration.txt`)。
2. 添加或编辑 `drainingSettings` 对象。
    
    - 将 `enableDraining` 设置为 `true`。
    - 将 `drainingTimeOutInSeconds` 设置为客户端在退出前可用于排空的最长时间（以秒为单位）。允许的值为 60 到 14400（1 分钟到 4 小时）。低于 60 秒的值会自动调整为 60 秒。超过 14400 秒（4 小时）的值会自动调整为 14400 秒。进行此调整时，会记录警告。
3. 保存文件。
4. 重新启动或重新部署 Bridge 客户端。

示例

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

未配置该功能时的默认值：

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">设置</th><th style="font-weight: bold;">默认</th></tr><tr><td><code>enableDraining</code></td><td>False（排空关闭）</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1,800（30 分钟）</td></tr></tbody></table>

### 步骤 2：停止客户端以开始排空

当 Bridge 进程收到 `SIGTERM` 或 `SIGINT` 信号时，将开始排空。诸如 `docker stop`、`podman stop` 和 Kubernetes pod deletion 等命令会为您发送 `SIGTERM`。如果您直接在主机上而不是在容器中运行 Bridge，请直接向 Bridge 进程发送 `SIGTERM` 以触发排空。

**注意：**强制终止（例如 `docker kill`、`kill -9` 或将宽限期设置为 `0`）会发送 `SIGKILL` 信号。`SIGKILL` 无法由应用程序处理，它会绕过排空并立即取消正在运行的数据提取刷新。

默认的编排器宽限期很短，因此您必须显式增加宽限期，使其超过您的 `drainingTimeOutInSeconds`。建议增加几分钟，以便在最后一个作业完成后正常退出：

- **Docker** 或 **Podman**：传递 `--time <seconds>` 标志（默认为 10 秒）。
- **Kubernetes**：在 Pod 规范中设置 `terminationGracePeriodSeconds`（默认值为 30 秒）。

### 步骤 3：验证排空执行

若要验证排空是否成功，请使用以下方法之一：

- **客户端日志**：检查 `TabBridgeClientConfiguration.txt` 日志输出中的以下条目：
    
    - `enableDraining=true; beginning graceful drain`：确认排空已开始。如果您看到的是 `enableDraining=false`，则表明未应用该设置，并且 Bridge 立即停止而未进行排空。
    - `BridgeDrainMetrics: outcome=natural`：表示每个作业都在超时之前完成，并且进程正常退出。
    - `BridgeDrainMetrics: outcome=wait_elapsed`：表示在所有作业完成之前已达到超时时间。当时仍在运行的任何刷新均未完成。
    
    此外，如果您配置的 `drainingTimeOutInSeconds` 超出了允许的范围，请检查日志中是否有关于自动超时调整的任何警告。
- **Bridge 状态**：查看 Tableau Cloud 中的“作业”页面或 Bridge 数据提取，以验证正在进行的作业是否在客户端关闭之前完成。退出前未完成的作业显示为失败，可以手动重新运行。

有关排空故障排除，请参见[排空问题故障排除](https://help.tableau.com/current/online/zh-cn/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)。