---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8ac65fced628849ebe73dcc991212e3f83596e3681c18ee028d207338f38e2b
title: 停用产品密钥
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fa2237ce48825117f1fcff09967ccd65bd35ae14b245b5f081dcb0e1e3696d9
description: Deactivate a Tableau Server product key when needed.
---
[跳转到主要内容](#main-content)

# 停用产品密钥

在某些情况下，您必须停用产品密钥：

- 更改硬件配置
- 更改产品密钥
- 将产品密钥转移到新安装

## 开始之前

验证您是否在移除正确的产品密钥。您可以通过在 CLI 中运行 [tsm licenses list](https://help.tableau.com/v0.0/server-linux/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 来查看许可证详细信息。

1. 在浏览器中打开 TSM：
    
    https://<tsm-computer-name>:8850
2. 单击“**配置**”，并单击“许可”：
    
    ![许可窗口，显示即将到期的许可证。](/tableau/next/zh-cn/server-linux/zh-cn/Img/license_deactivate.png)
3. 选择要停用的产品密钥，然后单击“停用许可证”。
4. 停用密钥后，重新启动 Tableau Server。
    
    **注意：**如果重新启动之前没有其他产品密钥保持激活状态，则 Tableau Server 将不会以可用状态重新启动。如果发生这种情况，您将无法使用 Tableau Server，直到在 TSM 中激活新的产品密钥。

1. 在初始节点（安装了 TSM 的节点）上以管理员身份打开命令提示符。
2. 运行以下命令：
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`