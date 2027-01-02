---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 814c991fbb2abec93af6ef7c9d03a5bc6af5ded866a4e95e0002673ebba6fb63
title: 再現可能なビルド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/reproducible-builds.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/reproducible-builds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2ceb9dffa669e14d464581327a6b5fc8ada010f61bf9b97019fd8107aaf7559
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# 再現可能なビルド

本番環境のプロジェクトが常に最新とは限らないため、いつでも特定のバージョンの Mule プロジェクトをビルドできると、メンテナンスが容易になります。

この目標を達成するには、次の手順を実行します。

- すべての Mule プロジェクトのソース制御を使用し、分岐、マージ、タギングをプロジェクトに適用します。  
    Eclipse 固有のファイルではチェックしないでください。  
    詳細は、 [Git Source Control](https://git-scm.com/book/en/v2)​ のドキュメントを参照してください。
- Apache Maven と、Nexus などの社内リポジトリマネージャーを使用して連動関係を厳密に管理します。  
    ガイドラインについては、​[「Mule での Maven のサポート」](https://docs.mulesoft.com/jp/mule-runtime/4.7/using-maven-with-mule)​ドキュメントを参照してください。