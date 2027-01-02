---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b3db2473f14c939ab50809dd44821cfecde52060e9cc5f6c1337b00c165aef8b
title: 再現可能なビルド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/reproducible-builds.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/reproducible-builds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 388780b287fa56eac2764270434ce1b026e63fb5b4dbd73b37ff301a5c41b87f
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# 再現可能なビルド

本番環境のプロジェクトが常に最新とは限らないため、いつでも特定のバージョンの Mule プロジェクトをビルドできると、メンテナンスが容易になります。

この目標を達成するには、次の手順を実行します。

- すべての Mule プロジェクトのソース制御を使用し、分岐、マージ、タギングをプロジェクトに適用します。  
    Eclipse 固有のファイルではチェックしないでください。  
    詳細は、 [Git Source Control](https://git-scm.com/book/en/v2)​ のドキュメントを参照してください。
- Apache Maven と、Nexus などの社内リポジトリマネージャーを使用して連動関係を厳密に管理します。  
    ガイドラインについては、​[「Mule での Maven のサポート」](https://docs.mulesoft.com/jp/mule-runtime/4.3/using-maven-with-mule)​ドキュメントを参照してください。