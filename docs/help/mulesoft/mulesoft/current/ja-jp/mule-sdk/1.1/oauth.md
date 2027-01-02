---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8f171e326957989f8eea63223d8049c147b388a0d06856af11c22a8b86eceb6
title: OAuth
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-sdk/1.1/oauth.md
canonical_url: https://docs.mulesoft.com/jp/mule-sdk/1.1/oauth
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7d5aff1c836661b297013d29fcab39befb4b92ca292453744d2113846e6cf58a
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.1"
latest: false
---
# OAuth

OAuth 2.0 は、業界標準の認証プロトコルです。OAuth 2.0 は、クライアント開発者の手間を簡素化することに主眼を置いており、Web アプリケーション、デスクトップアプリケーション、携帯電話、家庭用機器のそれぞれに特化した認証フローを提供しています。OAuth 2.0 プロトコルの詳細は、 [https://oauth.net/2/](https://oauth.net/2/)​ を参照してください。

SDK は、OAuth 対応​モジュールの開発をサポートしており、これらのモジュールでは OAuth プロトコルで認証される接続を確立できます。これにより、エンドユーザーに対しては OAuth プロトコルの複雑さのほとんどが隠されるため、OAuth の学習を不要にしています。

SDK による OAuth のサポートは以下に制限されます。

- OAuth バージョン 2 のみ
- [認証コード許可](https://docs.mulesoft.com/mule-sdk/latest/authorization-code)​種別
- [クライアントログイン情報](https://docs.mulesoft.com/mule-sdk/latest/client-credentials)​許可種別 (バージョン 1.3 以降で使用可能)