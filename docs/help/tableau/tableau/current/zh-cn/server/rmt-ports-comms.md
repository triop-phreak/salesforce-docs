---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26686f47cac7414931d43e93116db2f9312c92926f11a1cce45e834bc7aaddcf
title: Tableau Resource Monitoring Tool 通信端口
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef18fd96582e222e4700e14f0eb62a38209ba4904efe67ff8f9b40c8b2150d50
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 通信端口

本文列出了 Tableau Resource Monitoring Tool 使用的通信端口、默认端口配置，以及如何在网络需求需要与默认设置的通信端口不同时更改这些端口。

## RMT Server

您可以使用以下方法更改或更新端口信息：

- [rmtadmin master-setup](https://help.tableau.com/current/server/zh-cn/rmt-admin-cmdline.htm#rmtadmin_master_setup) 命令
- Web 界面：从安装 RMT Server 的计算机，转到：`http://localhost/setup/server`

### RMT Server 通信

使用的端口：9001、443 和 80

- 安装程序最初默认使用端口 9001，但在初始配置后将默认值更改为 80。
- 初始安装时 SSL 自签名证书用于端口 443。默认情况下，RMT Server 侦听端口 80，并将尝试为 SSL 将流量转发到 443。任何用户指定的证书也将用于端口 443。
    - 在用户将流量传输到 RMT Server 期间，以及使用 Web 界面注册代理时，将使用证书。
    - 我们通常不建议更改端口 443。但是，如果由于环境限制，您需要更改此端口，则需要在连接到 RMT Server 时显式列出端口号。如果使用 Web 界面注册代理，则必须显式指定用于连接到 RMT Server 的端口号。
- 端口 80 用于非 SSL 流量，可以在初始设置期间或安装后更改。
- RMT Server 将直接连接到 Tableau Server 网关进行 REST API 调用。
- 如果提供 PostgreSQL 信息（可选），RMT Server 将直接连接到 Tableau Server 存储库以查询信息。有关在 RMT 服务器和 Tableau Server 存储库之间配置 SSL 的信息，请参见[安装前检查清单 - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-cn/rmt-install-checklist.htm)。

### RabbitMQ

RabbitMQ 是用于在代理和 RMT Server 之间代理信息的组件（消息队列）。

使用的端口：5671、5672

- RabbitMQ 已安装并侦听端口 56711 (TLS)、5672 （非 TLS）。
- RabbitMQ 的 TLS 通信默认启用。

### PostgreSQL 数据库

使用的端口：5555

- PostgreSQL 数据库已安装并侦听端口 5555。无法更改此端口。
- PostgreSQL 具有 Resource Monitoring Tool 使用的 `admin` 用户。`readonly` 用户用于连接到从 Resource Monitoring Tool Web 界面下载的 .tds 文件中的 Resource Monitoring Tool PostgreSQL 数据库。有关下载 .tds 文件的详细信息，请参见[使用 Tableau 数据源文件浏览监视数据](https://help.tableau.com/current/server/zh-cn/rmt-tds-files.htm)。
- PostgreSQL 需要 SCRAM-SHA-256 身份验证。有关详细信息，请参见[使用 Tableau 数据源文件浏览监视数据](https://help.tableau.com/current/server/zh-cn/rmt-tds-files.htm)。

## 代理

使用的端口：9002、443、5672

- 在安装过程中，代理安装程序打开一个 Web 浏览器，该浏览器仅用于在端口 9002 上侦听的注册。
- 如果使用 Web 界面完成代理注册，则注册过程将使用端口 443。如果使用命令行完成注册，则注册过程将通过 RabbitMQ 并使用端口 5672。
- 代理通过端口 5672 使用 RabbitMQ 发送日志文件和 WMI 信息。