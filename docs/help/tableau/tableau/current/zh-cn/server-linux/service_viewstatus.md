---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6da274e2327c84bb7e180b1af6e06ac718b5429b49bbe51a556a2f6743a6b86
title: 查看服务器进程状态
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/service_viewstatus.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbb2680ad4cfbe3ced8a0da0f48ff8679d0fb7d090ac672f7cc13daf52f7ffca
description: View Tableau Server process status using TSM CLI or web UI.
---
[跳转到主要内容](#main-content)

# 查看服务器进程状态

可以通过运行 TSM CLI 命令或访问 Tableau Server 上的 TSM Web UI 或管理页面来查看服务器进程状态。

## 使用 TSM CLI 查看进程状态

运行以下命令：

`tsm status -v`

此命令输出实例上配置的所有进程及其相应的状态。

## 在 Web UI 中查看进程状态

管理员可在 Tableau Server 或 Tableau 服务管理器 (TSM) 中的两个位置查看 Tableau 进程的状态。您也许能够访问其中的一个或两个位置，具体情况取决于您的帐户和服务器的设置方式。显示的大多数进程状态信息在两个“状态”页面上是重复的。此部分将介绍每个页面，并确定每个页面特有的信息。

**注意**：Web UI 位置中显示的状态页显示在给定节点上配置的全部进程的子集。若要查看所有进程，您必须运行 TSM CLI 命令 `tsm status -v`。

- Tableau 服务管理器 (TSM) 页面可在 TSM 中访问，并可由 TSM 管理员查看。您必须能够登录到 TSM 才能看到此页面。有关登录 TSM 的信息，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm)。
- Tableau Server 状态页面出现在 Tableau Server Web UI 中，可由 Tableau Server 管理员访问。此页面包括 Tableau Server 进程，以及故障排查文档的链接（如果进程未按预期方式运行）。如果将鼠标指针悬停在进程的状态指示器上，工具提示将显示该进程正在其上运行的节点名称和端口。Tableau Server 状态页面不显示 TSM 进程。有关以管理员身份登录 Tableau Server 的信息，请参见[登录到 Tableau Server 管理区域](https://help.tableau.com/current/server-linux/zh-cn/sign_in_server_admin.htm)。

### Tableau 服务管理器 (TSM) 状态页面

TSM 状态页面显示服务器进程（包括 TSM 控制器和许可证服务器）的状态。这两个进程不会显示在 Tableau Server 状态页面上。

![显示三个服务器节点上进程状态的表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/statusTSM.png)

可能的状态指示器列在表的底部：

![五种系统状态图标：活动、忙碌、降级、错误和停止。](/tableau/current/zh-cn/server-linux/zh-cn/Img/statusTSM-icons.png)

### Tableau Server 状态页面

![服务器进程状态。](/tableau/current/zh-cn/server-linux/zh-cn/Img/statusServer.png)

可能的状态指示器列在表的底部：

![六种不同的状态标记：主动、忙碌、被动、未经许可、关闭和状态不可用。](/tableau/current/zh-cn/server-linux/zh-cn/Img/statusServer-icons.png)

当 Tableau Server 正常工作时，大多数进程将显示“主动”、“忙”或“被动”（存储库）。

- **主动** — 进程按预期方式工作。有关可能的主动状态的详细信息，请参见[服务器进程疑难解答](https://help.tableau.com/current/server-linux/zh-cn/service_status_troubleshoot.htm)中的“文件存储”。
- **忙碌** — 进程正在完成一些任务。有关详细信息，请参见[服务器进程疑难解答](https://help.tableau.com/current/server-linux/zh-cn/service_status_troubleshoot.htm)中的“文件存储和存储库”。
- **被动** — 存储库处于被动模式，或者进程无法接收流量。有关详细信息，请参见[服务器进程疑难解答](https://help.tableau.com/current/server-linux/zh-cn/service_status_troubleshoot.htm)中的“存储库”以及“索引和搜索服务器”。
- **未许可** — 进程未获许可。
- **关闭** — 进程已关闭。根据进程，这种状态的含义有所不同。
- **状态不可用** — Tableau Server 无法确定进程的状态。

如果有其他信息，则状态图标和相应文档链接下将显示一条消息：

![文件已准备好移除。](/tableau/current/zh-cn/server-linux/zh-cn/Img/status_filestore_ready.png)

**注意：**Tableau Server 设计为可进行自我更正。如果服务或进程停止响应或关闭，Tableau Server 会尝试重新启动它。这可能需要 15 到 30 分钟才能完成。因此，立即对服务或进程通知做出反应可能会适得其反，尤其是在具有冗余服务的安装中，这些服务可以在重新启动时处理请求。

有关进程状态疑难解答的详细信息，请参见[服务器进程疑难解答](https://help.tableau.com/current/server-linux/zh-cn/service_status_troubleshoot.htm)。

### 外部节点

某些进程可以在 Tableau Server 外部配置。例如，文件存储可以在 SAN 或 NAS 上配置，存储库可以部署到 AWS RDS 实例。在这种情况下，Tableau Server 的“状态”页面会将这些进程显示在**“外部节点”**上（状态为**“E”**），Tableau 服务管理器 (TSM) 状态页会将这些进程显示在**“外部”**上，并带有复选标记，指明进程是在外部配置的。

**将文件存储显示为是在 Tableau Server 外部配置的 Tableau 服务器管理器 (TSM) 状态页面：**

![Tableau Server Manager 状态窗口，其中选择了外部文件存储。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tsm-status-external-file-store.png)

**将文件存储显示为是在 Tableau Server 外部配置的 Tableau Server 状态页面：**

![显示 Tableau Server 进程当前状态的表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/server-status-external-file-store.png)

## 此部分中的其他文章