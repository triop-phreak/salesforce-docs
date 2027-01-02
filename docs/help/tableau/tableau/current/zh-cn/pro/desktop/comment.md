---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 272f07ca38dc49925c3d6fa2c1d088d4430fadcef1a8b100325b364a6333bcb6
title: 向视图添加注释
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f867c6aa62886dcd2a41947117d0830645a14e840cb502294d21440d531b4474
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 向视图添加注释

注释使您能与其他 Tableau Server 或 Tableau Cloud 用户讨论数据发现。

**提示：**若要在重新发布工作簿时保留注释，请确保使用相同的工作簿和视图名称。

## 添加注释

1. 在视图上方的工具栏中，单击注释按钮。
    
    ![工具栏上的光标悬停在添加或查看评论图标上。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/comment_toolbar_highlight.png)
2. 在右侧的“注释”窗格中，输入您的评论。
3. 如果您想通知其他人有关注释的事宜，请包括 @mention。@mention 搜索显示最多 10 个用户，按字母顺序排列。如果您在查找某人时遇到困难，请尝试搜索用户名而不是显示名称，例如，jjohnson 而不是 Jane Johnson。
    
    ![用于添加要在评论中提及的个人姓名的字段。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/comment_mention.png)
4. 如果已对视图进行筛选，请单击快照图标 ![以条形图表示的评论快照图标，角落处有一个回形针。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/comment_snapshot_icon.png) 以共享突出显示所描述数据的交互式图像。
    
    **注意：**如果视图是[已筛选用户](https://help.tableau.com/current/pro/desktop/zh-cn/publish_userfilters.htm)的视图，则快照图标不会出现，从而保护安全数据。
5. 单击“发布”。
    
    ![两个用户之间关于条形图中数据点的评论线程的窗格视图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/comments_pane.png)
6. 若要筛选视图并详细查看数据快照，请将光标悬停在缩略图上，并单击“查看”。
    
    ![关于条形图的评论快照的窗格视图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/comments_pane_view_snapshot.png)
    
    您提到的人将收到有关您的评论的通知。通知可以通过电子邮件、Tableau 的应用程序内通知中心或 Tableau for Slack 应用程序（如果站点连接到 Slack 工作区）来发送。有关详细信息，请参见[管理您的帐户设置](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm "#change-notification-settings")和[使用适用于 Slack 的 Tableau 应用程序接收通知、搜索和共享](https://help.tableau.com/current/pro/desktop/zh-cn/slack_tableau.htm)。

## 删除注释

如果注释不必要或不准确，您可以快速将其删除。只需单击右上角的“X”。

![使用 X 图标进行评论可删除突出显示的评论。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/comment_delete.png)

如果您是注释的创建者、内容所有者或具有相应站点角色的项目主管，或者是管理员，则可以删除注释。若要了解需要哪些站点角色才能获得完全项目主管访问权限，请参见 Tableau Cloud 帮助中的[项目级管理](https://help.tableau.com/current/online/zh-cn/projects.htm#project-admin "链接会在新浏览器标签页中打开文章。")。