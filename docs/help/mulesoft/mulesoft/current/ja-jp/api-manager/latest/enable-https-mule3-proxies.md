---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa5efa38db1225a743914edb5313050229482b19976acaf3fa197a1609a03e08
title: Mule 3 API プロキシでの HTTPS の有効化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/enable-https-mule3-proxies.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/enable-https-mule3-proxies
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7fa453d257a29c93437cc71707ebe540fc0fa950639f824e932bcc997515bc8f
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# Mule 3 API プロキシでの HTTPS の有効化

Mule 3.x API プロキシで HTTPS を有効にして、API のプライバシーと保護を強化します。HTTPS は、クライアントが実際の API と通信し、認証済みコンテンツを受信していることを確認します。

プロキシアプリケーションが HTTPS 要求をサポートできるようにする手順は、次のとおりです。

1. API Manager から、API プロキシを​[ダウンロード](https://docs.mulesoft.com/jp/api-manager/latest/download-proxy-task)​して​[デプロイ](https://docs.mulesoft.com/jp/api-manager/latest/proxy-latest-concept)​します。
2. Anypoint Studio から、API プロキシ (Mule ゲートウェイ) に​[キーストア (SSL 証明書)](https://docs.mulesoft.com/mule-runtime/latest/tls-configuration#use-anypoint-studio-to-configure-tls)​ を追加します。
3. 変更したプロキシを​[エクスポート](https://docs.mulesoft.com/studio/import-export-packages)​します。
4. Runtime Manager で、プロキシアプリケーションを探します。
5. **\[Settings (設定)\]**​ から、​**\[Choose File (ファイルを選択)\]**​ メニューの ​**\[Upload File (ファイルのアップロード)\]**​ を選択し、変更したプロキシを選択します。