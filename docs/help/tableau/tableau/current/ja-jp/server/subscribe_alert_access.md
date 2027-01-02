---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60bf74c3e2b8ecaf6a716fcb0e8c3e54f84df49f396a52650722bccc48713b7f
title: サブスクリプションおよびデータ主導アラートへのアクセスの確保
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server/ja-jp/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b03bbd99437514058eabae5b7d9bf47efdc256ca5accaf6e39684a25d63a944c
description: Ensure users can access subscriptions and data-driven alerts.
---
[メイン コンテンツに進む](#main-content)

# サブスクリプションおよびデータ主導アラートへのアクセスの確保

ユーザーが Tableau Server ツールバーで \[サブスクライブ\] ボタンおよび \[アラート\] ボタンを表示し、関連するメールを受信できるようにするには、次を行います。

- **Tableau Server での SMTP 通知とイベント通知の構成**: [サブスクリプションのサーバー設定](https://help.tableau.com/current/server/ja-jp/subscribe.htm)」を参照してください。
- **ユーザーが Tableau Server の電子メール アドレスを持っていることを確認する**: ユーザーは、[\[アカウント設定\] ページ](http://onlinehelp.tableau.com/current/pro/desktop/ja-jp/useracct.htm)で電子メール アドレスを更新できます。
- **データベース認証資格情報を埋め込む、または要求しない**:ビューにデータをメールで送信するには、Tableau Server がユーザーの関与なしにデータにアクセスできる必要があります。これは、埋め込まれたデータベースのクレデンシャルを使用するワークブック、Tableau Server データ ソース、または認証資格情報を必要としないデータ (パブリッシュ時にワークブックに含まれるファイルなど) を使用することで達成できます。
- **ユーザーが必要なワークブックおよびビューにアクセスできるようにする**: サーバー上のワークブックやビューへのアクセスは、\[表示\] パーミッションによって制御されます。メール メッセージのコンテンツのイメージを受信するには、\[画像/PDF のダウンロード\] パーミッションも必要です。詳細については、[パーミッション](https://help.tableau.com/current/server/ja-jp/permissions.htm#permissioncapabilities)を参照してください。
- **埋め込みビューでは信頼できる認証の使用を避ける**:制限付きのチケット (既定) を使用して埋め込みビューのレンダリングを行っている場合、\[サブスクライブ\] ボタンおよび \[アラート\] ボタンは表示されません。
    
    (アラートのみ) ユーザーが表示および接続機能を使用して、パブリッシュされたデータソースにアクセスできることを確認します。