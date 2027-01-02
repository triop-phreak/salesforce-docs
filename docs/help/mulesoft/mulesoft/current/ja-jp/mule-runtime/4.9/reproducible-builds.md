---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 350d5fb2e4aa2ec68a7bc5eb36e4e2a26b794a7443afc998d18de88384d8b879
title: 再現可能なビルド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/reproducible-builds.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/reproducible-builds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d7dba1c6ab393d0e17cc37dafab1e611e34d2120097b66ad5611221c76985441
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# 再現可能なビルド

本番環境のプロジェクトが常に最新とは限らないため、いつでも特定のバージョンの Mule プロジェクトをビルドできると、メンテナンスが容易になります。

この目標を達成するには、次の手順を実行します。

- すべての Mule プロジェクトのソース制御を使用し、分岐、マージ、タギングをプロジェクトに適用します。  
    Eclipse 固有のファイルではチェックしないでください。  
    詳細は、 [Git Source Control](https://git-scm.com/book/en/v2)​ のドキュメントを参照してください。
- Apache Maven と、Nexus などの社内リポジトリマネージャーを使用して連動関係を厳密に管理します。  
    ガイドラインについては、​[「Mule での Maven のサポート」](https://docs.mulesoft.com/jp/mule-runtime/4.9/using-maven-with-mule)​ドキュメントを参照してください。