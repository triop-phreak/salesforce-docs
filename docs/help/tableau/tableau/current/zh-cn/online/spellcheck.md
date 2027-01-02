---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5e537dda870f95bb2bbf2541f74a0127576e3a6084475b24fef230c9cba9147
title: 拼写检查（仅限 Tableau Cloud 和 Tableau Server）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/spellcheck.md
canonical_url: https://help.tableau.com/current/online/zh-cn/spellcheck.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8103fd172615fe6f1440826e6a3220ecbe477403c63a4f7132b2edae303ea874
description: Use your browser's spell check on rich text content in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 拼写检查（仅限 Tableau Cloud 和 Tableau Server）

从 Tableau 2024.2 开始，您可以使用 Web 浏览器的内置拼写检查功能来识别拼写错误，并在 Tableau 中的以下富文本制作组件中找到文本内容的正确拼写建议：

- 工具提示
- 说明
- 工作表标题
- 仪表板标题
- 仪表板描述
- 图例标题
- 筛选器控件标题
- 参数控件标题
- 注释
- 荧光笔控件标题
- 页面控件标题
- 故事标题
- 故事描述
- 标记标签
- 可视化项替代文本
- 字段注释
- “编辑组和别名”对话框

在这些丰富的制作组件中输入文本时，系统会标记被识别为可能存在拼写错误的单词。举例来说，如果您使用的是 Google Chrome 或 Safari，单词下面会有一条红色波浪线。您可以右键单击该单词并从 Web 浏览器中查看拼写建议列表。

Tableau 属性目前不支持拼写检查，例如使用 SQL 元素创建自定义字段名称。

由于此功能由您的 Web 浏览器提供支持，因此浏览器提供的外观和拼写建议可能会略有不同。如果您的文本被错误标记，您可以将单词添加到您的 Web 浏览器的本地词库中。

您使用的 Web 浏览器确定了该功能是否启用以及支持哪些语言。如果您想关闭拼写检查，您可以通过 Web 浏览器的拼写检查设置来实现。

## 支持的浏览器和语言

Tableau 支持以下语言：英语（美国）、英语（英国）、荷兰语、法语（法国）、法语（加拿大）、德语、意大利语、西班牙语、巴西葡萄牙语、瑞典语、日语、朝鲜语、繁体中文、简体中文和泰语。

由于此功能由您的网络浏览器支持，因此请务必检查浏览器的文档以确认浏览器支持您所选语言的拼写检查。