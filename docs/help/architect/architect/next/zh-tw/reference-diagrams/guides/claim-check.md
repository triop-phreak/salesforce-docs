---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 1e9d268086b4f11f578ddcd3b95a59dc43b53da4ea192c1007216cfc7b02e18c
title: 索賠檢查
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 8c27b2a289b7c84f3a9e68d9605abed56ff0a7d506639e92f290a5e9a273e313
products:
  - 參考圖表
  - Architect Site Content Repo
---
# 索賠檢查

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="宣告檢查 - 顯示在修改記錄時要發佈的事件。 事件的訊息內文會儲存在個別的資料存放區中,而標題 (其中包含宣告檢查) 會傳遞給訂閱者。 訂閱者接著會在準備好必要時處理資訊時,使用宣告檢查來檢索訊息內文。">

## 描述

此圖顯示索賠檢查模式。當修改記錄時,此模式會發佈並將事件發佈至 Event Bus。事件的訊息內文會儲存在個別的資料存放區中,而包含索賠檢查的標題會傳遞給訂閱者。然後,當訂閱者準備好處理資訊時,訂閱者便會使用索賠檢查,以提取訊息內文。

## 可下載連結

- [透明](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [影像](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
