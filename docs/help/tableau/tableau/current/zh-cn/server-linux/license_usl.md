---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8387e5e23ae2b539aed714732edf026c90e3aac227a3ffda3612c3ac0228f40
title: 可更新订阅许可
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c50360b06a5a8975563b2db4b9e70245a41fc44d7984bff11d48f369f8697c61
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[跳转到主要内容](#main-content)

# 可更新订阅许可 (USL)

可更新订阅许可无需为各种产品类型、容量或订阅期管理多个单独的产品密钥，从而简化了 Tableau Server 的许可证管理要求。

## 了解 USL 的基础知识

使用 USL，Tableau 部署的所有许可功能和属性（其"许可证权利"）均作为单个统一产品密钥进行预置。

此外，USL 将后续许可证续订、加载项和权利更改的交付整合为随时间推移对单个可更新产品密钥进行的更新，因此它始终反映其指定部署的完整许可证权利。

您可以将每次更新视为向现有产品密钥添加一层新属性；这些分层更新每个都有一个唯一对应的激活 ID。当您将服务器安装与 Tableau 的许可服务同步（通过激活或刷新产品密钥）时，最新的激活 ID 会提取到您的本地服务器安装，以反映您的部署的更新后的许可证权利。

提取产品密钥的最新激活 ID 所需的过程会有所不同，具体取决于部署的 Internet 连接。

## 在联机或已连接的环境中激活 USL

在联接或已连接环境中，用于激活和解锁部署的许可证权利的 USL 产品密钥随着时间的推移保持不变。

- 通过激活或刷新原始 USL 产品密钥（在 Tableau 客户门户中反映为"密钥名称"），连接的环境就会自动提取可用于您的许可证权利的最新激活 ID，这通过与 Tableau 的托管许可服务的实时通信来实现。
- 对于配置为使用 Tableau 的授权运行 (ATR) 许可服务的服务器安装，这些更新会在定期使用 ATR 服务签入服务器期间在后台以静默方式下载。

## 在脱机或断开连接的环境中激活 USL

在脱机或断开连接的环境中，Server 和 Tableau 托管的许可服务之间没有直接通信，因此 USL 产品密钥则不能用于自动检索新的激活 ID 更新。

- 相反，管理员必须通过 Tableau 的脱机激活流程直接激活最新的激活 ID，以反映部署许可证权利的更新。
- 将新的激活 ID 添加到您的许可证权利之后，之前的激活 ID 不能用于激活；它们在功能上变得过时了。
- 为此，最新的当前激活 ID 始终反映在 Tableau 客户门户中，作为 USL 产品密钥的许可证详细信息视图中可见的"脱机激活 ID"。
- 由于许可证权利的任何更新都会生成新的激活 ID，因此脱机激活 ID 将随着时间的推移反复更改。

> [!IMPORTANT]
> 
> **重要信息：**Tableau 的脱机激活要求客户使用最新的脱机激活 ID 来激活软件的任何新安装。

### 在脱机环境中管理许可证权利更新

鉴于在断开连接的环境中激活 USL 产品密钥时需要利用最新的脱机激活 ID，因此在尝试激活任何新的或现有的 Tableau Server 安装之前，请务必从 Tableau 客户门户并获取当时最新的脱机激活 ID。此 ID 这可能与您上次使用的不匹配。

Salesforce 的预置系统会定期同步，以确保完整、准确的履行，这可以为您的许可证权利生成一个新的脱机激活 Id，与任何特定购买或订阅续订无关。请务必在对部署中的有效许可进行任何更改_之前_（包括在部署服务器软件的任何新安装之前）检查客户门户，以确认当前的脱机激活 ID 并确保成功激活。

以下是与脱机激活 ID 生命周期相关的一些要点：

- 成功激活_始终需要_
    
    1. 停用先前的脱机激活 ID，以及
    2. 激活当前的脱机激活 ID。
    
    对于配置为使用 ATR（脱机）的服务器安装，会自动处理较早脱机激活 ID 的停用。
- 颁发新的脱机激活 ID 会_阻止_使用任何先前的脱机激活 ID 进行新的激活。
    
    因此，在部署中进行任何许可更新之前，请务必查阅客户门户。
- 新的脱机激活 ID _不会影响_您之前激活过 USL 产品密钥的任何 Server 环境。
    
    - 在直接应用新的脱机激活 ID 之前，这些安装不会反映您更新的许可证权利。

### USL 脱机激活说明

**注意**：使用 ATR 并为 Tableau Server 激活 USL 许可证时，您可以使用产品**密钥名称**或**脱机激活 ID**。我们建议使用密钥名称，因为您不需要确定脱机激活 ID。

若要在脱机或断开连接的环境中激活 USL：

1. 确定 Tableau Server 部署的当前产品密钥或脱机激活 ID。
    
    您可以在 Tableau 客户门户中找到脱机激活 ID，方法是导航到“许可证”窗格并单击您的 USL 产品密钥以打开“许可证详细信息”视图。该 20 位字符串标记为“脱机激活 ID”。有关更多详细信息，请参见知识库文章[找到在 Tableau Server 上脱机激活的正确密钥](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=zh-cn)
2. 在 Tableau Server 上激活产品密钥或脱机激活 ID，具体取决于您的激活方法。
    
    按照[脱机激活 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate_off.htm)中的步骤脱机激活 Tableau Server（适用于 USL 和 USL 之前的产品密钥）。

### USL 脱机许可证权利更新

在脱机环境中更改许可证权利所需的步骤取决于您的激活方法（ATR 或旧版 FNO）和 Tableau Server 版本。

- ATR _及_版本 2023.1.0 或更高版本：
    
    不支持使用 ATR 脱机激活许可证更改。必须从 Tableau Server 安装中本地移除许可证，并且支持人员必须手动停用许可证。有关详细信息，请参见 [Tableau Server 2023.1+：使用 ATR 进行脱机许可证停用不可用](https://help.salesforce.com/s/articleView?id=001534333&type=1) 知识文章。
- 旧版 FNO 激活_或_2023.1.0 之前的任何版本：
    
    1. 从客户门户获取当前脱机激活 ID
    2. 停止 Tableau Server：
        
        tsm stop
    3. 在 Server 上发起现有已激活密钥的脱机停用。此脱机激活 ID 在您的环境中现已过时。脱机停用将创建返回请求文件。保存此文件。您将需要它来完成将来的步骤。
    4. 针对新的脱机激活 ID 发起脱机激活请求。这将生成一个激活请求。保存该文件供下一步使用。
    5. 将返回请求文件和激活请求文件都传输到可以访问互联网的计算机上。
    6. 导航到[脱机激活页面](https://www.tableau.com/zh-cn/support/activation)并按以下顺序发起两个请求：
        
        1. 上传返回请求文件并下载响应文件；保存并继续。
        2. 上载激活请求文件并下载响应文件；保存并继续。
    7. 将返回响应文件和激活响应文件都传输到断开连接的 Tableau Server 计算机。
    8. 应用返回响应文件。
    9. 应用激活响应文件。
    10. 启动 Tableau Server：
        
        tsm start