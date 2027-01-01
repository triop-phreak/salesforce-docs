---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 216b1f1234a84b95ec8b44890f7b375546b51a5c63625aba1293a72d7ee8d5f1
title: プラットフォームイベントによる非同期処理
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 52b63589c60c4ad39be9ba59ebfd9df0aaa56486e2ee7d486170e456a6a373c1
products:
  - 参照図
  - Architect Site Content Repo
---
# プラットフォームイベントによる非同期処理

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="asynchronous processing via platform events (プラットフォームイベントを介した非同期処理) - プラットフォームイベントでの非同期処理のしくみを示します。バスに公開されたイベントは、確定後に公開を介して順番に配信され、個別の同期コンテキストのフローで一括処理されます。">

## 説明

次の図は、プラットフォームイベントを使用した非同期処理のインタラクションプロセスフローを示しており、広範なアーキテクチャパターンの一部としてイベントがイベントバスに公開される方法を示しています。このパターンは、メイントランザクションをブロックせずにプロセスが下流作業をトリガーし、Salesforce が面倒な作業を非同期で処理する必要がある場合に設計されています。

## ダウンロード可能なリンク:

- [Lucid](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [画像](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
