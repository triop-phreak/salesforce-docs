---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cfa29b10d488c30019a4d678c057846233378ab4ed818cd456c0c41e9301ce2
title: Tableau Server 视图的嵌入图像
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00378d7d06267866f11642791be0910ce6d4c51cd9e1c4eac85bb108a2dac1cd
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[跳转到主要内容](#main-content)

# Tableau Server 视图的嵌入图像

除了将视图嵌入到 `<script>` 或 `<iframe>` 标记中之外，还可以将视图作为图像嵌入。嵌入图像时，视图不具有交互性；但在每次该页面完全重新加载时，视图将会更新，显示最新数据。

**注意：** 只有当访问嵌入图像的用户具有活动 Tableau Server Web 浏览器会话，并使用 Active Directory 自动登录时，此方法才有效。

1. 导航到要嵌入图像的页面。
2. 编辑页面并添加 `<img>` 标记，其中的源是您在视图上单击“共享”并随后单击“复制连接”时获得的 URL。例如：
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">