---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b9556bbb0689e724b00409afb8b7241f14ea4d0bd160ac896e918775a96be85
title: 準拠通知の送信
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-governance/configure-notifications.md
canonical_url: https://docs.mulesoft.com/jp/api-governance/configure-notifications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2596846ffd805c08873690018fa2c4f7b20ddf6663f7f80688e7643a69a2e62b
description: MuleSoft Documentation Site
products:
  - API Governance
latest: true
---
# 準拠通知の送信

API Governance コンソールまたは Anypoint CLI を使用して通知を設定することで、通知を自動的に送信できます。API Governance コンソールからメールを手動で送信することもできます。

各メール通知には次のコンテンツが含まれます。

- 準拠していない API の名前
- API が失敗したガバナンスルールセット
- Exchange で API を開いたり、Design Center でコードを表示したりするためのリンク

## [](#send-auto-notifs)自動準拠通知を送信する

API の最新バージョンが非準拠になったときにメールを自動的に送信するように、通知を有効にして設定します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">通知は、選択した受信者で設定されている有効な連絡先メールアドレスがある場合にのみ送信されます。</td></tr></tbody></table>

検証中に準拠状況が変化すると、新しい準拠エラーが発生した各ルールセットに対して自動通知が送信されます。API のそのバージョンが初めて特定のルールセットに準拠しなかった API についてのみ通知が送信されます。

通知が送信される可能性がある変更は次のとおりです。

1. ルールセットの追加または削除を含む、ガバナンスプロファイルの更新
2. API の新しいバージョンのパブリッシュ
3. API のタグの変更
4. ガバナンスルールセットの更新

### [](#コンソールで通知を有効にして設定する)コンソールで通知を有効にして設定する

コンソールで準拠通知を有効にして設定する手順は、次のとおりです。

1. API Governance コンソールで、プロファイルの作成または更新中に、​**\[Next (次へ)\]**​ ボタンと ​**\[前へ\]**​ ボタンを使用して、通知を有効にするプロファイルの ​**\[Notifications (通知)\]**​ ページに移動します。
2. まだ選択していない場合は、​**\[Nonconformance notification (非準拠通知)\]**​ の ​**\[Enabled (有効)\]**​ を選択します。
3. 受信者を選択します。
    
    - **API Publisher (API パブリッシャー)**​: リストされている Anypoint Platform アカウントで指定されたメールアドレスを使用して、API パブリッシャーにメールを送信
    - **API Contact (API 連絡先)**​: Exchange のアセットで指定された連絡先にメールを送信
    - **Others (その他)**​: メールアドレスのカンマ区切りのリストにメールを送信

### [](#cli-を使用した通知の有効化および設定)CLI を使用した通知の有効化および設定

CLI を使用して準拠通知を有効にして設定するには、​`governance create profile`​ または ​`governance update profile`​ コマンドを使用してプロファイルを作成または更新するときに次のオプションを使用します。

\--notify-publisher
--notify-contact
--notify-others a@a.a,b@b.com

`--notify-off`​ オプションと共に ​`governance update profile`​ コマンドを使用して通知を無効にできます。

[「API Governance CLI を使用してガバナンスプロファイルを作成する」](https://docs.mulesoft.com/jp/api-governance/create-profiles#create-profile-cli)​または​[「API Governance CLI を使用してガバナンスプロファイルを更新する」](https://docs.mulesoft.com/jp/api-governance/create-profiles#update-profile-cli)​を参照してください。

## [](#send-manual-notifs)API オーナーに手動で通知を送信する

何らかの理由で API オーナーに手動で通知する場合 (API が準拠していない場合や、プロファイルを変更した場合など)、直接メール通知を送信できます。

API オーナーに通知メールを手動で送信する手順は、次のとおりです。

1. API Governance コンソールで、次の操作を実行します。
    
    - プロファイルから API オーナーに通知メールを送信するには、ガバナンスプロファイルを選択する。
    - 特定の API の準拠に関する通知メールを送信するには、​**\[APIs (API)\]**​ タブを選択し、その API の概要行でアクションを表示する。
2. **\[Notify Owner (オーナーに通知)\]**​ アイコンをクリックします。
3. 受信者を選択します。
    
    - **API Publisher (API パブリッシャー)**​: リストされている Anypoint Platform アカウントで指定されたメールアドレスを使用して、API パブリッシャーにメールを送信
    - **API Contact (API 連絡先)**​: Exchange のアセットで指定された連絡先にメールを送信
    - **Others (その他)**​: メールアドレスのカンマ区切りのリストにメールを送信
4. メールのテキストを確認し、​**\[Notify Owner (オーナーに通知)\]**​ をクリックします。

## [](#関連情報)関連情報

- [指定された API へのガバナンスルールセットの適用](https://docs.mulesoft.com/jp/api-governance/create-profiles)