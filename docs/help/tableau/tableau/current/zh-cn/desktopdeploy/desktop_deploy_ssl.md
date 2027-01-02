---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee5845147acde3155124674e5971e60e6dbcab30ee9c8fbd7c81e8badd52df14
title: 配置 SSL
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 404ebaf21ea3a4dc8f2f754e70c00dd1f8ff0733b5068e581f78d07b00160cc3
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# 配置 SSL

或者，您可以配置安全套接字层 (SSL) 加密以将 Tableau Desktop 和 Prep Builder 连接到使用 SSL 的服务器。您将需要确保安装 Tableau Desktop 和 Prep 的计算机上已安装了所需的根证书。

**重要信息：**Tableau 正在从 OpenSSL 3.1.0 升级到 OpenSSL 3.4.0。此更改将于 2025 年 6 月（适用于 Tableau Cloud）和 2025.2.0 版（适用于 Tableau Desktop 和 Prep）生效。Tableau Server 将在版本 2025.3 中开始使用 OpenSSL 3.4.0。此更改非常重要，因为 OpenSSL 3.4.0 默认为二级安全性，该级别需要 2048 位或更长的密钥。多年来，Tableau 一直在推荐此长度的密钥，但如果您选择使用 1 级安全性，则需要生成和部署新的密钥对。如果您一直在按照建议生成和使用 2048 位或更长的密钥，则无需进行操作。有关生成密钥的详细信息，请参见 Tableau Server 帮助中的[生成 SSL 密钥](https://help.tableau.com/current/server/zh-cn/ssl_cert_create.htm#generate-a-key)。

与 IT 部门或系统管理员合作来完成这些步骤。

有关如何将 Tableau Server 配置为使用 SSL 加密的信息，请参见[配置外部 SSL](https://help.tableau.com/current/server/zh-cn/ssl_config.htm)。

## 针对 Tableau Desktop 和 Tableau Prep Builder 配置 SSL

**Windows**

1. 将证书文件 (.crt) 复制到运行 Tableau Desktop 或 Tableau Prep Builder 的计算机。
2. 双击证书文件，单击“安装证书”，然后单击“**下一步**”。
3. 选择“将所有的证书都放入下列存储”。
    
    浏览以选择“受信任的根证书颁发机构”，然后单击“确定”\>“下一步”\>“完成”。
4. 验证是否在 Tableau Server 中配置了 SSL 证书链文件。
5. 等待证书完成导入，然后单击“确定”。
6. 验证 Windows 证书存储中是否没有 Tableau Server CA 的重复证书。
    
    1. 从“开始”菜单中，键入 `certmgr`，然后打开“管理计算机证书”。
    2. 导航到“受信任的根证书颁发机构”\>“证书”。
    3. 如果有 Tableau Server 的重复证书，请打开每个证书，并在“详细信息”选项卡上检查序列号。
    4. 删除序列号与正确 Tableau Server 证书不匹配的所有 Tableau Server 证书。
    5. 为“中间证书颁发机构”\>“证书”中的任何重复 Tableau Server 证书执行步骤 3 和 4。

**Mac**

1. 验证是否在 Tableau Server 中配置了 SSL 证书链文件。
2. 将根证书添加到计算机的密钥链，确保证书颁发机构受您的计算机信任。有关详细信息，请参见 Apple 支持站点中的[在 Mac 上使用“钥匙串访问”将证书添加到钥匙串](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac)。
    
    **免责声明：**尽管我们尽最大努力确保外部网站的链接保持正确、最新并相关，但 Tableau 对于外部提供商所维护的页面的准确性或新鲜度不担负任何责任。请与外部网站联系来获取其内容相关问题的答案。