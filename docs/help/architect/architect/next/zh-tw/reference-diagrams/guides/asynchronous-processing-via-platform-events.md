---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5cf1957bebdb69da1ff595125f540f508514ef1d94b4042b78e8eb507b14616a
title: 透過平台事件進行非同步處理
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6b93cf1387200c5860f380bbb7926e2f4172db6e6de3661dbe8777c33da348d5
products:
  - 參考圖表
  - Architect Site Content Repo
---
# 透過平台事件進行非同步處理

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="透過平台事件非同步處理 - 顯示非同步處理如何與平台事件搭配運作。 發佈至匯流程的事件會透過認可後的發佈順序傳送,然後由不同同步內容中的流程大量處理。">

## 描述

此圖說明使用平台事件進行非同步處理的互動流程,顯示事件如何作為更廣泛結構模式的一部分發佈至 Event Bus。此模式針對程序需要觸發下游工作而不封鎖主要交易的情境設計,讓 Salesforce 以非同步方式處理繁重的工作。

## 可下載連結:

- [透明](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [影像](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
