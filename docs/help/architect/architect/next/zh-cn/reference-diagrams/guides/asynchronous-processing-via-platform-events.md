---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 556cd33fdc3934203baa843c627c82d1a891e6377e5af168103906bd5d69bfaa
title: 通过平台事件异步处理
collection: architect
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/architect/next/zh-cn/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 60a52fbb006de904f6dfa9cf380065222722c436a8bb7ba4ea4d0415d5147c45
products:
  - 参考图表
  - Architect Site Content Repo
---
# 通过平台事件异步处理

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="通过平台事件异步处理 - 显示异步处理如何处理平台事件。发布到总线的事件在提交后按顺序通过发布传递，然后由流在单独的同步上下文中批量处理。">

## 描述

该图说明了使用平台事件的异步处理的交互流程，显示了事件如何作为更广泛的架构模式的一部分发布到事件总线中。此模式设计用于进程需要触发下游工作而不阻止主要事务的场景，允许 Salesforce 异步处理繁重的工作。

## 可下载链接：

- [路西德](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [图像](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
