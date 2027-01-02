---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 249e5e5119b493373ae8cc2698c6dd5c1c3b3bb3f1b5b3bc00d7e66b87f30a9b
title: アプリケーションログの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-manage-app-logs.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-manage-app-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: efaecab4632ec51111a2c921057f3a32f2bf202e4d512e2d8097b847f2b6d6cf
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# アプリケーションログの管理

ログは、共有スペースと非公開スペースのどちらにデプロイされたアプリケーションでも使用できます。

組織に Titanium サブスクリプションがある場合、Anypoint Monitoring を使用して、より高度な検索とログ管理を行うことができます。詳細は、[Anypoint Monitoring の概要](https://docs.mulesoft.com/jp/monitoring/)を参照してください。

## [](#configure-logging)アプリケーションのログの設定

CloudHub 2.0 にデプロイされたアプリケーションの場合、デフォルトでログが有効になっています。

### [](#ログを無効化または有効化する)ログを無効化または有効化する

アプリケーションのログを無効化または再有効化する手順は、次のとおりです。

1. **\[Logging (ログ)\]**​ タブをクリックします。
2. **\[Forward application logs to Anypoint Platform (Anypoint Platform にアプリケーションログを転送)\]**​ オプションを選択解除または選択します。
3. **\[Apply Changes (変更を適用)\]**​ をクリックします。

ログを無効にしても、Runtime Manager ナビゲーションメニュー ​**\[Logs (ログ)\]**​ ヘッダーが引き続き表示されますが、アプリケーションログは収集されません。

### [](#ログレベルおよびカテゴリを設定する)ログレベルおよびカテゴリを設定する

ログに含める追加のログレベルとカテゴリを設定する手順は、次のとおりです。

1. **\[Monitoring (監視)\]**​ タブをクリックします。
2. ログレベルを選択します。
    
    - **INFO (情報)**​: 有益情報のメッセージ
    - **DEBUG (デバッグ)**​: デバッグメッセージ
    - **WARNING (重要)**​: 警告メッセージ
    - **ERROR (エラー)**​: 例外が発生した場合などのエラーメッセージ
    - **FATAL (致命的)**​: アプリケーションが失敗した場合の致命的なメッセージ
3. 必要に応じて、ログレベルを選択し、​`package.name`​ を入力して Enter キーを押すことで、特定の Java パッケージクラスのログレベルを設定します。
4. **\[Apply Changes (変更を適用)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ログレベルを変更して ​<strong>[Apply Changes (変更を適用)]</strong>​ をクリックすると、アプリケーションが再起動します。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Log4j を使用したログシステムとのインテグレーション](https://docs.mulesoft.com/jp/cloudhub-2/ch2-integrate-log-system)
- [デプロイ済みアプリケーションのログデータの表示](https://docs.mulesoft.com/jp/cloudhub-2/ch2-view-logs)
- [Anypoint Monitoring の概要](https://docs.mulesoft.com/jp/monitoring/)