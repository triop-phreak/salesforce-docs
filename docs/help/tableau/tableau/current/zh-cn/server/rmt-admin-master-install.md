---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 349b1bf2000de3c74fdc4ae4505c751f54b6f3ef336ea2ca98aa008143cd22b0
title: 使用 Web 界面安装 RMT Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-admin-master-install.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-admin-master-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 194f7f9d63f04ce8bc2a5e7638444aa470b71a1bf42fd7daa5bbea810f340242
description: Install the RMT Server using the web interface on Windows.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 使用 Web 界面安装 RMT Server

Resource Monitoring Tool 服务器（RMT 服务器）承载用户与之交互的 Web 应用程序。它还可以进行大量的后台处理，对代理中的数据进行排序和监视。RMT Server 必须安装在专用硬件上。

通过 Web 界面进行的安装当前仅支持 Windows 安装。如果要在 Linux 上安装，请参见[使用命令行安装 RMT Server](https://help.tableau.com/current/server/zh-cn/rmt-admin-master-install-cli.htm)。

**注意**：从版本 2025.3.4 开始，Windows 安装程序的更新略微更改了安装工作流。

**若要安装 RMT Server，请执行以下操作：**

安装 RMT 服务器有三个主要步骤：

- 安装服务器软件
- 配置 RMT 服务器
- 创建一个新环境。

详细的分步过程描述如下：

1. **安装服务器软件：**
    1. 运行 RMT Server 安装程序。
    2. 阅读 EULA 之后，选择“I agree to the license terms and conditions”，并单击“Install”。
        
        **注意**：如果您计划安装到非默认位置，请使用[安装到非默认位置](#Installi)中提供的指引。默认位置为 **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**。
    3. 如果“用户帐户控制”对话框打开，单击“Yes”以允许安装程序进行更改。
    4. 作为第一步，RMT Server 安装程序将首先安装某些必备组件。必备组件包括 RabbitMQ、Erlang 和 PostgreSQL 数据库。PostgreSQL 数据库用于存储从 Tableau Server 收集的使用情况数据。然后，它将继续安装 RMT Server。
    5. 安装结束时，将打开“**Server Configuration**”网页。
2. **配置 RMT 服务器：**
    1. 页面应已填写。如果需要，对值进行任何更新。
        
        **注意：**记下“**主机名**”。用于访问 RMT Server 的 Web 界面使用此格式：_https://<主机名>_。
    2. 默认情况下， Resource Monitoring Tool 使用自签名证书与 RMT Server 进行 HTTPS 通信。若要利用自己的证书，请将指纹值替换为要使用的证书的指纹值。如果要授权安全的 HTTPS 通信，请选中“Require HTTPS”选项。
        
        选中“Require HTTPS”选项还需要选择证书模式，并在必要时提供其他详细信息。主要有三个选项可供选择：
        
        1. **默认**：此模式使用安装程序提供的默认自签名证书。
        2. **本地**：此模式允许您在 Resource Monitoring Tool **/config** 文件夹中指定基于文件的证书。选择“**本地**”模式后，“**证书名称**”字段将变为可用。列出的选项将对应于位于 **/config** 文件夹中的证书文件组。
        3. **存储**：此模式允许您在 Windows 证书存储中输入证书的指纹。
            
            仅当所选证书需要密码时，才使用“**密码**”字段。
    3. 通过单击“**Test Server Configuration**”来测试服务器配置。
        
        **注意：**如果您看到以下错误，请使用[排查 SSL 证书错误](https://help.tableau.com/current/server/zh-cn/rmt-troubleshoot-ssl-certificate.htm)主题中提供的说明：  
        _Certificate doesn't include accessible private key（证书未包括可访问的私钥）_
    4. **“密码”**部分允许您配置将应用于用户帐户，并将应用于稍后将创建的管理用户帐户的密码要求。
    5. 在**“身份验证”**部分，您可以配置会话的超时期限。如果用户在设置的超时期限内未访问会话，则会话将过期，他们将需要再次登录。默认情况下，此期限设置为 240 分钟。您还可以启用 **Sliding Expiration** 选项以在超时期限内访问会话时重置超时期限。
    6. 单击“Save and Restart Server”。
        
        **注意：**如果您看到以下错误，请使用[排查 SSL 证书错误](https://help.tableau.com/current/server/zh-cn/rmt-troubleshoot-ssl-certificate.htm)主题中提供的说明：  
        _Certificate doesn't include accessible private key（证书未包括可访问的私钥）_
    7. 服务器重新启动后，系统会提示您创建管理用户和密码。
    8. 使用上一步骤中刚刚创建的管理凭据登录后，Resource Monitoring Tool您将看到一条消息，指出尚未创建任何环境。单击“**Add an environment**”以设置新环境。
3. **创建一个新环境：**
    1. 创建一个新环境：填写环境的详细信息，比如名称和标识符。Tableau Server REST API 和 Tableau Server 存储库配置用于与 Tableau Server 通信。Tableau Server 存储库配置是可选的，但该配置是访问 Tableau Server 的首选方法。
        
        当 RMT 连接到 Tableau Server 存储库时，您可以选择配置安全加密连接。为了在 RMT 和 Tableau Server 存储库数据库之间使用 SSL 连接，必须将 Tableau Server 配置为使用 SSL。有关详细信息，请参见[针对内部 Postgres 通信配置 SSL](https://help.tableau.com/current/server/zh-cn/ssl_config_postgres.htm)。
    2. Tableau 存储库配置：
        
        在“Tableau Repository Configuration”部分：
        
        1. 在“SSL Mode”下拉框中，选择“Prefer SSL”或“Require SSL”配置与 Tableau 存储库的 SSL 连接。选择“Disable”意味着 SSL 永远不会用于进行 Tableau Server 存储库连接。
            
            在“Prefer SSL”模式下，Resource Monitoring Tool 将在第一次尝试中使用 SSL，如果失败，则后续尝试将使用非加密连接。
            
            在“Require SSL”模式下，如果 SSL 连接失败，则与 Tableau Server 存储库的连接将完全失败。在这种情况下，Tableau Server REST API 连接将用于与 Tableau Server 进行通信。
        2. 您可以选择提供 Tableau Server 生成的指纹，也可以将 **server.crt** 文件复制到 Resource Monitoring Tool 主服务器计算机。如果您选择复制证书文件，则不必提供指纹。有关详细信息，请参见[配置 Postgres SSL 以允许从客户端直接连接](https://help.tableau.com/current/server/zh-cn/ssl_config_direct_cx.htm)。
4. 单击“**Save**”。您将看到页面中新增了一个部分 - **Agent Configuration**。此部分允许您下载安装和配置代理所需的引导程序文件。
    
    > [!IMPORTANT]
    > 
    > **注意：**如果对环境配置进行任何更新，则必须在下载引导程序文件之前单击“**保存**”。
    
    ![带有用于输入 Tableau 服务器和代理配置设置的字段的表单。](/tableau/current/zh-cn/server/zh-cn/Img/rmt-new-envrionment-agent-bootstrap.png)

## 安装到非默认位置

### RMT Server

Tableau 建议使用 _\\Tableau\\Tableau Resource Monitoring Tool_ 作为 RMT Server 的安装位置。示例非默认位置：**D:\\Tableau\\Tableau Resource Monitoring Tool**。

**若要在安装版本 2025.3.4 或更高版本的过程中选择非默认位置，请使用以下步骤：**

1. 运行 RMT Server 安装程序。
2. 在“欢迎使用”页面上，选择**“选项”**。
3. 在**“安装选项”**下的**“安装位置”**字段中，输入位置。
4. 继续执行安装步骤 2，如[使用 Web 界面安装 RMT Server](#InstallMaster)中所述。

**若要在安装 2025.3.4 之前的版本的过程中选择非默认位置，请使用以下步骤：**

1. 运行 RMT Server 安装程序。
2. 在 EULA 页面上，选择**“自定义”**。
3. 在**“安装选项”**下的**“安装位置”**字段中，输入位置。
4. 继续执行安装步骤 2，如[使用 Web 界面安装 RMT Server](#InstallMaster)中所述。

## 谁可以执行此操作

为了安装 Resource Monitoring Tool，您必须具有以下所有各项：

- 正在安装 Resource Monitoring Tool 的计算机上的管理员权限。
- Tableau Server 管理员站点角色。
- Resource Monitoring Tool 管理员帐户。

## 后续步骤

[使用 Web 界面安装代理](https://help.tableau.com/current/server/zh-cn/rmt-admin-agent-install.htm)