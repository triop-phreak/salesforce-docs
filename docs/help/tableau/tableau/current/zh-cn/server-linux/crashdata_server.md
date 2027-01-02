---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34347100c34b6b4f0bc6fbe4d104c6d927050690579dfbe645e8a692e17b2470
title: 服务器崩溃报告程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/crashdata_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/crashdata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8893962720095dc759d0e8287c12a47ca31a1d622c08b5a9947cc8bc19325a18
description: Understand the Server Crash Reporter that sends crash logs to Tableau for diagnosis.
---
[跳转到主要内容](#main-content)

# 服务器崩溃报告程序

Tableau Server 管理员可以启用一个选项，以在服务器具有导致崩溃的问题时允许将日志和相关文件发送到 Tableau。Tableau 使用这些文件来确定和解决导致崩溃的问题。此选项默认情况下处于禁用状态，并且只应该在无须遵守数据隐私相关法规的组织中启用。

**重要信息：**如果您的数据须遵守隐私法规，请不要启用崩溃报告。

如果 Tableau Server 具有导致崩溃的问题，则会生成日志文件和转储文件。如果启用了崩溃数据上载功能，那么这些文件将被自动收集并压缩成预定时间在后台发送的加密包。此加密包以小块形式发送以限制对网络性能产生的影响。一次只会打包和上载一个崩溃报告（在上载之前的包之前不会打包新的崩溃报告），并按“先进先出”顺序发送。您可以安排在非使用高峰期窗口中执行发送，以进一步减少对您的用户造成的任何影响。

加密包由崩溃转储文件和日志组成，包括以下文件：

- 崩溃/核心转储文件
- 与崩溃相关的错误日志文件
- 与崩溃相关的清单文件

这些文件可能包含包括以下内容的数据：

- 特定于计算机的信息（例如：硬件、操作系统、域）。
- 发生崩溃时内存内容的快照，包括应用程序活动详细信息（比如与数据连接有关的信息）、用户在 Tableau 中执行的操作，以及在 Tableau 中处理的数据。
- Tableau 信息，包括客户可识别的信息。

## 此部分中的其他文章