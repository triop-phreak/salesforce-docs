---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e212738c165ed69ebfc81d5692fb0e61f48f1de44e0677f1702de615d5a22c5
title: Studio 外でのデバッグ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/debugging-outside-studio.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/debugging-outside-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d67a3931c13ff77d04130c65f157dc27c147588caf7833086785921bb2bcdb11
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Studio 外でのデバッグ

Anypoint Studio で Mule アプリケーションのトラブルシューティングを行うには、​[Studio ビジュアルデバッガー](https://docs.mulesoft.com/studio/visual-debugger-concept)​を使用できます。これを使用すると、ブレークポイントを設定して実行を停止し、イベントを確認できます。

Studio 外で Mule アプリケーションを作成する場合は、MUnit を使用してアプリケーションをテストするか、リモートデバッグをアクティブ化することができます。

## [](#munit-を使用したアプリケーションのテスト)MUnit を使用したアプリケーションのテスト

MUnit とは Mule アプリケーションテストフレームワークであり、インテグレーションおよび API の自動テストをビルドできます。完全なインテグレーションおよびユニットテスト機能が提供され、継続的なデプロイメント環境とのインテグレーション用に Maven および Surefire と完全に統合されています。

詳細は MUnit のドキュメントを参照してください。

## [](#リモートデバッグのアクティブ化)リモートデバッグのアクティブ化

次の Linux の例のように、​**\-debug**​ オプションを使用して Mule を開始し、リモートデバッグをアクティブ化することができます。

$MULE\_HOME/bin/mule -debug

このオプションを使用すると、Mule は通常どおりに開始され、次のメッセージがコンソールに記録されます。

Listening for transport dt\_socket at address: 5005

これで Mule をポート 5005 でリモートでデバッグできます。以下の手順に従って。Mule をデバッグします。

1. Eclipse にアクセスし、​**\[Run (実行)\] > \[Debug Configurations (デバッグ設定)\]**​ メニューを選択します。ここで、ポート 5005 を使用する ​**\[Remote Java Application (リモート Java アプリケーション)\]**​ 設定を作成します。
2. 設定パネルの 2 番目のタブで、Mule ローカルインスタンスのソースコードを外部アーカイブとして追加します。
3. 設定画面の右下隅にある ​**\[Debug (デバッグ)\]**​ ボタンをクリックします。ローカルの Mule インスタンスがその起動シーケンスを再開し、これでアプリケーションをステップごとにデバッグできます。

5005 以外のポートを使用する場合は、Mule のデバッグ手順を実行する前に Mule 起動スクリプト内の ​JPDA\_OPTS​ プロパティファイルを変更します。