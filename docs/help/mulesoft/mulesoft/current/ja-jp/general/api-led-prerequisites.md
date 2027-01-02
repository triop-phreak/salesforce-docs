---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff8c3bd5f9be717284aebd970a7174aa38e9d3eb12526f9819f65a85257a927b
title: ステップ 1.API を構築するための前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/general/api-led-prerequisites.md
canonical_url: https://docs.mulesoft.com/jp/general/api-led-prerequisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37f63ed0c8fbc14474011a87cccb271dd93f2171f6d54e874d5288d98058a7a9
description: MuleSoft Documentation Site
products:
  - ホーム
latest: true
---
# ステップ 1.API を構築するための前提条件

API 主導のジャーニーを開始する前に、必要なツールとアクセス権があることを確認してください。

- 自分の Anypoint Platform 組織のユーザー名とパスワード。まだ Anypoint Platform 組織を持っていない場合は、Anypoint Platform でトライアル組織を作成してください。
    
    [トライアル組織の作成](https://anypoint.mulesoft.com/login/#/signup)
- Anypoint Studio 7.16.0 以降をダウンロードします。Anypoint Studio は、アプリケーションを構築して Anypoint Platform にデプロイするための豊富な機能を備えた Eclipse ベースの IDE です。
    
    [Anypoint Studio をダウンロード](https://www.mulesoft.com/lp/dl/studio)
- REST 要求のテストには Advanced REST クライアントや Postman などのクライアントが必要ですので、まだ持っていなければ入手してください。このチュートリアルでは、Advanced REST クライアントを使用します。
    
    [Advanced REST クライアントのインストール](https://github.com/advanced-rest-client/arc-electron/releases)
    
    プラットフォームによっては、別のクライアントのインストールや、 [GitHub からの Advanced REST クライアントのインストール](https://github.com/advanced-rest-client/arc-electron/releases)​が必要な場合もあります。

## [](#役に立つヒント)役に立つヒント

- ブラウザーウィンドウを 2 つ開いて、片方で手順を参照しながら、他方で作業を実行しましょう。
- Advanced REST クライアントのタイムアウトは長く設定しましょう。デバッグの実行中に REST 要求がタイムアウトしないようにするためです。