---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d3a7fab9deda73a6f0e19295b5672c799ec966f9e3e372ad55df370446f82d07
title: 再現可能なビルド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.5/reproducible-builds.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.5/reproducible-builds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 271e34f20b1d98a903a3c756072c0662574937d3c64df5e12389d64356351e0b
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.5"
latest: false
---
# 再現可能なビルド

本番環境のプロジェクトが常に最新とは限らないため、いつでも特定のバージョンの Mule プロジェクトをビルドできると、メンテナンスが容易になります。

この目標を達成するには、次の手順を実行します。

- すべての Mule プロジェクトのソース制御を使用し、分岐、マージ、タギングをプロジェクトに適用します。  
    Eclipse 固有のファイルではチェックしないでください。  
    詳細は、 [Git Source Control](https://git-scm.com/book/en/v2)​ のドキュメントを参照してください。
- Apache Maven と、Nexus などの社内リポジトリマネージャーを使用して連動関係を厳密に管理します。  
    ガイドラインについては、​[「Mule での Maven のサポート」](https://docs.mulesoft.com/jp/mule-runtime/4.5/using-maven-with-mule)​ドキュメントを参照してください。