---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 601dedd9fbdc6a5e38459859a16fd4a011bd575d8c94e5947c596adddbe01b8f
title: 服务器使用情况数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfd27c34e7312918bc71a056e54920c2efe6bb29d9280141d5a5c2d25faf7d55
description: Control whether Tableau Server usage data is sent to Tableau.
---
[跳转到主要内容](#main-content)

# 服务器使用情况数据

Tableau Server 管理员可以控制是否将 Tableau Server 中的使用情况数据发送给 Tableau。默认情况下，此选项处于启用状态，可以在初始安装时禁用，或者在安装 Tableau Server 之后使用 TSM Web UI 或命令行禁用。有关此使用情况数据的详细信息，请参见 [Tableau 产品使用情况数据](http://tableau.com/derived-data)。

除了产品使用情况数据外，Tableau 产品还会向 Tableau 发送基本产品数据。无论您是否禁用了产品使用情况数据的发送，都会发送此数据。您可以单独禁用基本产品数据的发送。有关详细信息，请参见[基本产品数据](https://help.tableau.com/current/server-linux/zh-cn/usage_data_basic_product_data.htm)。

## 禁用使用情况数据共享

您可以在安装 Tableau Server 时或在安装后随时禁用共享使用情况数据。

### 在安装时禁用使用情况数据共享

若要在安装 Tableau Server 时禁用与 Tableau 的使用情况数据共享，请在服务器初始配置过程中清除相关选项。有关详细信息，请参见[产品使用情况数据](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm#product_data)。

### 在安装后禁用使用情况数据共享

1. 在浏览器中打开 TSM：
    
    https://<tsm-computer-name>:8850。有关详细信息，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm)。
2. 单击“维护”选项卡。
3. 在“其他维护任务”下的“服务器使用情况数据”中，清除“发送使用情况数据以改进 Tableau 功能”：
    
    ![产品使用数据消息，请求允许收集有关您的功能使用情况的信息。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tsm-ui-server-usage.png)
4. 完成后，单击“待定更改”，然后单击“应用更改并重新启动”。

如果不想共享产品使用情况数据，请使用此 tsm 配置命令禁用相关选项：

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

如果待定更改需要重新启动服务器，`pending-changes apply` 命令将显示一个提示，告知您将进行重新启动。即使服务器已停止，此提示也会显示，但在这种情况下不会重新启动。您可以使用 `--ignore-prompt` 选项隐藏提示，但这样做不会改变重新启动行为。如果更改不需要重新启动，则会在不提示的情况下应用更改。有关详细信息，请参见[tsm pending-changes apply](https://help.tableau.com/current/server-linux/zh-cn/cli_pending-changes.htm#pending-changes-apply)。

## 此部分中的其他文章