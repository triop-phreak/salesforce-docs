---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6587d802a2fdb53e424f469e7def45e7e58f0519b3c1b9f8098546110d8d386d
title: 将工作簿保存到 Tableau Public
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/publish_workbooks_tableaupublic.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/publish_workbooks_tableaupublic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c29afae9692707986fbb46804a50594f6612fed06270637e23fc4e8fc835e209
description: Save workbooks to Tableau Public to share data discoveries publicly.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 使用 Tableau Public 保存工作簿

如果想要与您组织以外的世界共享您的数据发现，则可以将工作簿保存到 Tableau Public，这是一个免费的云服务。在 Tableau Public 上，任何人都可以与您的视图交互，或者下载您的工作簿或数据源。有关信息，请参见 [Tableau Public 网站](http://public.tableau.com/ "Tableau Public 网站")。

> [!IMPORTANT]
> 
> **重要信息**：发布到您的 Tableau Public 个人资料的工作簿和数据并不是私密的，任何人都可以自由访问。若要脱机工作或使用私有数据，您可以使用免费的 Tableau Desktop Public Edition 在本地保存工作簿。

### 将工作簿保存到 Tableau Public

1. 在 Tableau Desktop Professional 或 Public Edition 中打开您的工作簿后，选择“服务器”\>“Tableau Public”\>“保存到 Tableau Public”。您无法使用 Tableau Desktop Free Edition 保存到 Tableau Public。
    
    **注意：** 仅在创建了至少包含一个字段的可视化项后，此选项才可用。
2. 使用您的 Tableau Public 帐户登录。
    
    ![Tableau Public 登录屏幕。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/save_public2.png)
    
    如果没有帐户，请选择此链接以创建一个新帐户。
3. 键入工作簿名称，然后单击“保存”。
    
    将工作簿保存到 Tableau Public 时，发布过程将创建您的数据连接的数据提取。
    
    **提示：** 此标题将成为您的视图元数据的一部分。使用唯一标题将帮助其他人在搜索时发现它。（图像中显示的标题是一个好示例，说明了如何可以_不_命名您的工作簿）。
    
    ![保存到 Tableau Public，为您的工作簿指定一个描述性标题，以便其他人可以找到它。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/save_public3.png)
    
    发布工作簿后，系统会将您重定向到 [Tableau Public 网站](https://public.tableau.com/s/)上的帐户。

在 Tableau Public 上的配置文件页面上，执行以下任一操作以自定义您的配置文件：

- 将指针悬停在一个可视化项上，以执行诸如将其选为您的特色可视化项、隐藏、下载或删除可视化项等操作。
- 将指针悬停在一个可视化项上，然后选择“查看”以打开可视化项的主页。您可以在其中选择“编辑详细信息”以自定义元数据（如工作簿名称和说明）、添加永久链接，以及更改其他设置。
- 若要获得在社交媒体上共享的链接或要嵌入在网页中的代码，请显示视图，然后单击视图底部的“共享”。（您也可以以这种方式获得其他 Tableau Public 用户视图的链接和嵌入代码。）

### 使用 Tableau Desktop Public Edition 在本地保存工作簿

使用免费的 [Tableau Desktop Public Edition](https://www.tableau.com/zh-cn/products/public/download)，您可以选择将工作簿保存到 Tableau Public，也可以将工作簿保存在本地。通过本地保存，您可以脱机工作，直到您准备好在 Tableau Public 上分享您的工作为止，并且让您可以选择处理无法在 Tableau Public 上共享的私有数据。