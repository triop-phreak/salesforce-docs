---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9051191fb46ccdf43db155ff7e67bd03db68a86ce26045845ff1115e871d602b
title: 激活并注册 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/activate.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86bdaf81b80c09d60a493ad67b6f4351e8890058a20da00db6a6d2323783adda
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[跳转到主要内容](#main-content)

# 激活并注册 Tableau Server

您必须激活并注册 Tableau Server，然后才能使用它。

Tableau Server 要求至少使用一个产品密钥来同时激活服务器和指定可为用户分配的许可级别数。您可以在[客户门户](https://customer.tableau.com/)中访问自己的产品密钥。

如果需要在脱机计算机中激活 Tableau Server，请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate_off.htm)。如果需要激活附加产品密钥以将容量添加到现有的 Tableau Server 安装，请参见[将容量添加到 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/capacity_add.htm)。

## 先决条件

在继续执行本主题中的过程之前，请完成[安装和配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm)中概述的以下先决条件：

- [安装和初始化 TSM](https://help.tableau.com/current/server-linux/zh-cn/setup.htm)
- TSM 使用端口 8850。如果正在运行本地防火墙，请打开端口 8850。请参见[配置本地防火墙](https://help.tableau.com/current/server-linux/zh-cn/config_firewall_linux.htm)。

1. [登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm).
    
    您使用的帐户必须具有安装 TSM 的计算机上的管理权限。
2. 在“**激活**”页面上，输入或粘贴您的产品密钥，并单击“**激活产品密钥**”。
    
    **注意：**在 2023.3.0 之前的版本中，会显示激活试用许可证的选项。从版本 2023.3.0 开始，此选项已停用（或移除）。若要了解试用 Tableau Server 的选项，请与您的客户代表联系。
    
    激活产品密钥后，它将显示在**“已激活的产品密钥”**下。
    
    ![Tableau Server 激活屏幕，其中有一个用于输入 20 个字符的许可证产品密钥的字段。](/tableau/current/zh-cn/server-linux/zh-cn/Img/install_01_activate.png)
3. 若要激活另一个产品密钥，请键入您刚刚输入的密钥以添加新产品密钥，然后单击“激活产品密钥”。激活产品密钥后，它将显示在“已激活的产品密钥”下。继续以这种方式添加产品密钥，直到完成。
4. 产品密钥激活完成后，单击“下一步”。
    
    **注意**：如果您激活的产品密钥没有必要的容量（例如内核不足或仅是 Viewer（查看者）角色产品密钥），Tableau 服务管理器将显示 “应用的许可证不足”对话框。单击“激活另一个产品密钥”以添加另一个产品密钥，并增加 Tableau Server 安装的容量。
    
    ![有关 Tableau Server 部署的产品密钥激活不足的通知。](/tableau/current/zh-cn/server-linux/zh-cn/Img/install_01_insufficient_product_keys.png)
5. 在“注册”页面上的字段中输入您的信息，然后单击“注册”。
    
    ![Tableau Server 激活向导的注册步骤，其中必填字段用于填写联系信息、公司信息和区域详细信息。](/tableau/current/zh-cn/server-linux/zh-cn/Img/install_02_register.png)

### 激活 Tableau Server

若要激活 Tableau Server 以供生产使用，您必须有产品密钥。

若要激活产品密钥，请运行以下命令：

```
tsm licenses activate -k <product key>
```

若要激活为期两周的试用版，请运行以下命令：

```
tsm licenses activate -t
```

如果您无法激活 Tableau，例如，如果您收到如下错误：

License Server not available

请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate_off.htm)。

**如果在尝试运行 TSM 命令时收到拒绝访问错误，该怎么办？**

用于配置安装其余部分的帐户必须是在初始化过程中创建的 `tsmadmin` 组的成员。若要查看 `tsmadmin` 组中的用户帐户，请运行以下命令：

`grep tsmadmin /etc/group`

如果用户帐户不在该组中，请运行以下命令，将用户添加到 `tsmadmin` 组：

`sudo usermod -G tsmadmin -a <username>`

### 注册 Tableau Server

激活后，您需要注册 Tableau Server。为此，请创建一个注册文件，然后使用 `tsm register` 命令将其作为选项进行传递。

1. 生成一个可以通过运行以下命令来编辑的模板：
    
    `tsm register --template > /path/to/<registration_file>.json`
2. 编辑模板文件以创建完成的注册文件。
    
    下面是采用所需格式的注册文件的示例：
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **注意：**
    
    - `opt_in` 字段表示您希望接收来自 Tableau 的营销信息的偏好。对于许多国家/地区，默认值为 `false`。特定于国家/地区的法律可能会影响此字段的默认值。有关详细信息，请参见 Salesforce 网站上的[隐私信息](https://www.salesforce.com/ap/company/privacy/)。
    - `eula` 字段确认您接受最终用户许可协议 (EULA)。默认值为 `accept`。您必须接受 EULA 才能使用 Tableau Server。如果您不接受，则无法运行 Tableau Server。
3. 保存对文件进行的更改之后，使用 `--file` 选项传递该文件以注册 Tableau Server：
    
    `tsm register --file /path/to/<registration_file>.json`
    
    例如：
    
    `tsm register --file /usr/share/tableau-reg-file.json`

如果您有数据管理或 Advanced Management 的产品密钥，则必须激活该密钥才能使用附加功能。只有在服务器上至少激活了一个容量产品密钥后，才应激活这些许可证的产品密钥。

- 有关 Tableau Data Management 的许可证信息，请参见[许可 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_license.htm)。
- 有关 Tableau Advanced Management 上的许可证信息，请参见[关于 Tableau Server 上的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm)。

## 后续步骤

- [配置初始节点设置](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm)

## 此部分中的其他文章