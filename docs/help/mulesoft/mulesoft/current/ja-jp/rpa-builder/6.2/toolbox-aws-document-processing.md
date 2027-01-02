---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 398191a0f3aa02903893e2211ee7d95d7a673ab78b6aa5b8594ef7b8dafa7090
title: Document Processing
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-aws-document-processing.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-document-processing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c232551690f96a6cf5b83b20a71880338f0a33149a25988bee0ed80b9f823d0a
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Document Processing

Document Processing アクションステップでは、ドキュメントからデータを抽出し、Amazon Translate および Amazon Textract サービスを使用してテキストを翻訳できます。

次のアクションステップを使用するには、AWS のアクティブなサブスクリプションが必要です。

- [Credentials For AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-credentials-for-aws)
    
    Credentials for AWS アクションステップでは、AWS ログイン情報を 1 回セットアップすれば、そのログイン情報が必要な他の AWS で参照できます。
- [Entitites With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-entities-with-aws)
    
    Entities with AWS アクションステップでは、Amazon Comprehend を使用して、名前付きエンティティのテキストを調べて、そのテキストに関する情報を返すことができます。
- [ERP Docs With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-erp-docs-with-aws)
    
    ERP Docs with AWS では、Amazon Textract を使用して、請求書や領収書を分析し、関連データを抽出できます。
- [Key Values With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-key-values-with-aws)
    
    Key values with AWS アクションステップでは、抽出されたキー-値ペアを返す AWS Textract サービスにローカルファイルを送信してフォームデータを抽出できます。
- [OCR With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-ocr-with-aws)
    
    OCR with AWS アクションステップでは、抽出された値を返す AWS Textract サービスにローカルファイルを送信してドキュメントのテキストを認識できます。
- [Queries With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-queries-with-aws)
    
    Queries with AWS アクションステップでは、クエリパラメーターを指定してドキュメントから特定のデータを抽出できます。これにより、応答に必要なデータが含まれるようになり、JSON 出力をさらに絞り込んで関連する値を取得する必要がなくなります。
- [Tables With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-tables-with-aws)
    
    Tables with AWS アクションステップでは、抽出された値を返す AWS Textract サービスにローカルファイルを送信してテーブル内のテキスト値を認識できます。
- [Translate With AWS](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-translate-with-aws)
    
    translate with AWS アクションステップでは、Amazon Translate サービスを使用して、指定されたテキストを翻訳できます。

## [](#関連情報)関連情報

- [Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)
- [Amazon Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)
- [Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)