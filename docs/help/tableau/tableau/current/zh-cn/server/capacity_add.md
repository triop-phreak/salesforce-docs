---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f3699ef2ae1361c274941271100769db83b014b2fe07b9e46835f35644a2798
title: 将容量添加到 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/zh-cn/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abf09dec7ee26fe1377b83907fd847c4c4c3c0fa0d04ed4aebebde86c21deb81
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[跳转到主要内容](#main-content)

# 将容量添加到 Tableau Server

您可能需要将容量添加到您的 Tableau Server 安装，以便可以增加用户（如果您有基于用户的许可证），或增加内核数（如果您有基于内核的许可证）。

Tableau 将为您提供新的产品密钥，以便将容量添加到现有 Tableau Server 安装。您需要激活此密钥，并将它与现有的产品密钥一起使用以获取许可的组合容量。每项功能（例如“Data Management”）和许可证类型（例如“Explorer”）都需要密钥。有关密钥和许可证之间的关系的详细信息，请参见[tsm licenses list](https://help.tableau.com/current/server/zh-cn/cli_licenses_tsm.htm#TSMLicenseList)。

请按以下步骤将产品密钥添加至 Tableau Server。

如果您的 Tableau Server 未连接到 Internet，则必须执行脱机激活。请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate_off.htm)。

**注意：**如果您已升级到 Tableau Server 版本 2021.1 或更高版本，您不再需要在增加容量时重新启动 Tableau Server。有关详细信息，请参见[零停机许可](https://help.tableau.com/current/server/zh-cn/license_zero_downtime.htm)。

1. 如果已将运行 Tableau Server 的计算机配置为通过转发代理连接到 Internet，请按照[使用转发代理配置产品密钥操作](https://help.tableau.com/current/server/zh-cn/activate_proxy.htm)主题中的过程进行操作，然后再继续。
2. 在浏览器中打开 TSM：
    
    `https://<tsm-computer-name>:8850`
3. 在“配置”选项卡上单击“许可”，并单击“激活许可证”：
    
    ![许可配置页面，显示 Tableau Server 许可证及其到期日期的列表。](/tableau/current/zh-cn/server/zh-cn/Img/licensing.png)
4. 输入或粘贴新产品密钥并单击**“激活”**。
    
    ![许可证激活弹出窗口，其中有一个用于输入 20 位 Tableau Server 产品密钥的字段。](/tableau/current/zh-cn/server/zh-cn/Img/license-activate02_tsm.png)
5. 激活许可证后，系统可能会提示您向 Tableau 注册。在“注册”页面上的字段中输入您的信息，然后单击“注册”。
    
    ![Tableau Server 激活向导的注册步骤，其中必填字段用于填写联系信息、公司信息和区域详细信息。](/tableau/current/zh-cn/server/zh-cn/Img/install_02_register.png)

1. 如果已将运行 Tableau Server 的计算机配置为通过转发代理连接到 Internet，请按照[使用转发代理配置产品密钥操作](https://help.tableau.com/current/server/zh-cn/activate_proxy.htm)主题中的过程进行操作，然后再继续。
2. 将产品密钥复制到计算机。
3. 运行以下命令：
    
    `tsm licenses activate --license-key <license key>`
4. 激活许可证后，您可能需要注册 Tableau Server。为此，请创建一个注册文件，然后使用 `tsm register` 命令将其作为选项进行传递。
    
    1. 生成一个可以通过运行以下命令来编辑的模板：
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. 编辑模板文件以创建完成的注册文件。
        
        下面是采用所需格式的注册文件的示例：
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. 保存对文件进行的更改之后，使用 `--file` 选项传递该文件以注册 Tableau Server：
        
        `tsm register --file /path/to/<registration_file>.json`
        
        例如：
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`