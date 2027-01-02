---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e16b0ab6e0dae6a467d803701d2421c2e5b7dcd368d00a66f86897059de2dae
title: 再現可能なビルド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/reproducible-builds.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/reproducible-builds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26d9ea997173611d281dd22ef40f802ce448ac81aa11e1680c1caa34c29cb152
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# 再現可能なビルド

本番環境のプロジェクトが常に最新とは限らないため、いつでも特定のバージョンの Mule プロジェクトをビルドできると、メンテナンスが容易になります。

この目標を達成するには、次の手順を実行します。

- すべての Mule プロジェクトのソース制御を使用し、分岐、マージ、タギングをプロジェクトに適用します。  
    Eclipse 固有のファイルではチェックしないでください。  
    詳細は、 [Git Source Control](https://git-scm.com/book/en/v2)​ のドキュメントを参照してください。
- Apache Maven と、Nexus などの社内リポジトリマネージャーを使用して連動関係を厳密に管理します。  
    ガイドラインについては、​[「Mule での Maven のサポート」](https://docs.mulesoft.com/jp/mule-runtime/4.4/using-maven-with-mule)​ドキュメントを参照してください。