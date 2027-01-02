---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bee4600c7faaca66d184c32e492042a8d8e22a190dc4fa3dd20e77c234e948ce
title: 停止或重新启动 Tableau Server 计算机
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33bbfec3eb8268e780e7c3ca6d40f9acdce698cd84b42f913cb7ee1c56964aea
description: Stop or restart the computer running Tableau Server safely.
---
[跳转到主要内容](#main-content)

# 停止或重新启动 Tableau Server 计算机

最佳做法是，在停止或重新启动运行 Tableau Server 的计算机之前，您应_始终_停止 Tableau Server。无论您是在虚拟机 (VM) 上还是专用硬件上运行 Tableau，都是如此。您决不应在没有先停止 Tableau Server 的情况下关闭计算机。在 Tableau 正在运行时关闭计算机可能会导致重新启动 Tableau Server 时出现问题，并可能导致意外的结果。

为保险起见，无论您是使用脚本化过程关闭系统，还是手动关闭计算机，都请按照以下步骤进行操作：

1. 停止 Tableau Server。
    
    您可以通过命令行使用 `[tsm stop](https://help.tableau.com/current/server-linux/zh-cn/cli_stop_tsm.htm)` 命令，或使用 TSM Web UI 通过单击“Tableau Server 正在运行”并选择“停止 Tableau Server”来执行此操作。
    
    **注意：**即使在您停止 Tableau Server 之后，某些 TSM 进程也将继续运行。这是正常的，您可以继续并停止计算机。这些运行的服务设计为在计算机停止后自行关闭。
2. 停止 Tableau 之后，请停止计算机。
3. 准备就绪时，重新启动计算机。此操作可在完成计划的维护后进行，或者在将计算机关闭一段较长的停机时间之后进行。
4. 启动 Tableau Server。
    
    您可以通过命令行使用 `[tsm start](https://help.tableau.com/current/server-linux/zh-cn/cli_start_tsm.htm)` 命令，或使用 TSM Web UI 通过单击“Tableau Server 已停止”并选择“启动 Tableau Server”来执行此操作。
    
    TSM 将在计算机启动时自动启动，因此，即使 Tableau Server 已停止，您也可以运行 tsm 命令。