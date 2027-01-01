---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: e3484283b98201d8c5501e1bd3b6ed001a063084f3f2091ea51f0000f6ff4c72
title: 索赔检查
collection: architect
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/architect/next/zh-cn/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: b3c92c06795f801f359245cca6ac79fb326378991559b8a4cd1a2f17d30b15b1
products:
  - 参考图表
  - Architect Site Content Repo
---
# 索赔检查

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="声明检查 - 显示修改记录时正在发布的事件。当包含声明检查的标题传递给订阅者时，事件的消息正文存储在单独的数据存储中。然后，当订阅者准备好在必要时处理信息时，它使用声明检查来检索消息正文。">

## 描述

此图显示了索赔检查模式。此模式会在修改记录时发布事件到事件总线。事件的消息正文存储在单独的数据存储中，而包含索赔检查的标题被传递给订阅者。然后，当订阅者准备处理信息时，他们使用声明检查来检索消息正文。

## 可下载链接

- [路西德](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [图像](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
