---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0f1a94e0a3e337e14590d57ff12c08b5104dfb45851ec2cf8a1a94d333a8a22a
title: ポータルの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/managing-your-portal.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/managing-your-portal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad95634cd471202ec602604c4f59f2f0305eec5a073388e4dd2d7ddfdb46957d
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# ポータルの管理

ガイド付き設計を使用してポータルをスタイル設定したら、​**\[Manage your API portal (API Portal を管理)\]**​ ページに API、ユーザー、設定、環境を管理するオプションが表示され、ポータルの管理中に発生する問題が明らかになります。

- [API 管理](https://docs.mulesoft.com/jp/api-experience-hub/managing-apis)
    
    Exchange から API Portal に API を追加し、ポータルから API を削除して、Exchange にある API のリストを表示し、API バージョンの表示を変更します。
- [ユーザー管理](https://docs.mulesoft.com/jp/api-experience-hub/managing-users)
    
    メンバーと保留中の要求を表示して管理します。
- Settings (設定)
    
    [ポータルの Salesforce アカウントに関する情報を表示](https://docs.mulesoft.com/jp/api-experience-hub/viewing-salesforce-account-information)​して、​[ポータルを切断](https://docs.mulesoft.com/jp/api-experience-hub/disconnecting-the-portal)​します。
- [環境](https://docs.mulesoft.com/jp/api-experience-hub/working-with-sandboxes)
    
    API Portal の個別のデプロイメント環境を管理します。複数の Salesforce Sandbox 組織に接続し、それらを切り替えることができます。

## [](#api-管理ページでの問題の表示)API 管理ページでの問題の表示

API Experience Hub では、バックグラウンドで実行される診断チェックが提供され、ポータルの問題が特定されて、それらの問題が自動的に修正されたり、トラブルシューティングオプションが提供されたりします。チェックは、ページの読み込みまたは更新時、および UI でのアクションの実行時にトリガーされます。これらのチェックは、システム管理者がエラー状態を特定し、問題をトラブルシューティングするのに役立ちます。

API 管理ページで問題が検出されると、ページのバナーにメッセージが表示されます。このメッセージでは、システムが修正しようとしている問題がいくつか検出されたことが示されます。

![検出された問題を含むバナーの例](/mulesoft/current/ja-jp/api-experience-hub/_images/error-message-banner.png)

すべてのチェックとパッチを試行した後も問題が解決しない場合は、対処が必要な問題があることを示すメッセージがバナーに表示されます。これらの問題についての詳細を表示するには、​**\[View details (詳細を表示)\]**​ をクリックします。

ポータル内のページが読み込まれるか更新されるたびに、次の最小限の前提条件チェックが実行されます。

- Salesforce との接続が機能している。
- API Experience Hub パッケージが Salesforce 組織にインストールされている。
- 標準のプロファイルでアクセス管理チームが作成されている。
- 共有ユーザー (エクスペリエンスビルダープレビュー) が存在し、Salesforce にログインしてエクスペリエンスビルダーを操作するために必要なすべての権限がある。

問題には次の重要度があります。

- Error (エラー)
    
    ポータル内の 1 つまたは複数の機能の使用を妨げる問題。
- Warning (警告)
    
    何かが期待どおりに動作していないことを示す問題ですが、その問題に対処しなくてもポータルは引き続き使用できます。
- Info (情報)
    
    知っておくと役立つ情報ですが、ポータルの使用を妨げるものではありません。