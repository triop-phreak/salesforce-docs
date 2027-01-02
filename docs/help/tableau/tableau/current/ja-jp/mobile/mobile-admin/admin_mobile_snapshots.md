---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 040a3571bee44ec87166fd4843e4ccd9d5dc80b8f32a22b1cfb1d760f20f7e9c
title: Tableau Mobile データをデバイスで管理する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e66fbd502f6c912706d7ad4a94b31a6f1367abd3cdeae33af221781bf0cfcf5b
description: モバイル ユーザーがコンテンツを Tableau Server または Tableau Cloud で操作すると、サーバーが参照元のビジネス データを処理し、Tableau Mobile アプリがそれをレンダリングして表示します。コンテンツをより迅速に表示するため、Tableau Mobile はユーザーのデバイスの次のコンテンツをキャッシュします。
---
[メイン コンテンツに進む](#main-content)

# Tableau Mobile データをデバイスで管理する

## キャッシュされたプレビューとメタデータの理解

モバイル ユーザーがコンテンツを Tableau Server または Tableau Cloud で操作すると、サーバーが参照元のビジネス データを処理し、Tableau Mobile アプリがそれをレンダリングして表示します。コンテンツをより迅速に表示するため、Tableau Mobile はユーザーのデバイスの次のコンテンツをキャッシュします。

- スタート ページとして設定されたワークブックとビューのプレビュー、お気に入りのワークブックとビュー、およびお気に入りのコレクションにあるワークブックとビュー
- お気に入りのワークブックやビューに関するメタデータ (名前、サーバーと最後に同期した時刻など)

このコンテンツは、Tableau Mobile によって他の機密データとともに暗号化されます。詳細については、「[モバイル デバイス上のデータの暗号化](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_secure_communication.htm#encryption-at-rest)」を参照してください。

さらにセキュリティを強化するため、次のような場合保存されたデータは完全に削除されます。

- ユーザーはサーバーからサインアウトし、Tableau Mobile アプリをアンインストールします。
- ユーザー アカウントを Tableau Server または Tableau Cloud から削除し、そのユーザーが Tableau Mobile へのサインインを試みた場合。

コントロールを最大化するため、Tableau Mobile アプリやそのオフライン コンテンツすべてを削除できる MDM または MAM システムを使用してデバイスを管理することをお勧めします。

## サイトのオフラインプレビューを無効にする

既定では、オフラインプレビューはすべてのサイトで有効になっています。Tableau 管理者は、特定のサイトのオフライン プレビューを無効にして、ワークブックやビューがユーザーのデバイスに保存されないようにすることができます。オフライン プレビューを無効にすると、Tableau Mobile はプレビューを低解像度のサムネイル画像として表示するため、データに関する詳細が見えにくくなります。

1. Web ブラウザーで管理者としてサーバーとサイトにサインインします。
2. ナビゲーション ペインで、\[設定\] を選択します。
3. Tableau Mobile の \[設定\] で \[Enable offline previews (オフライン プレビューを有効にする)\] をオフにします。

**注:** 個々のユーザーは、[アプリ設定](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_get_started.htm#Change)でオフライン プレビューを無効にすることもできます。

## Tableau Server でのクライアント側レンダリングの最適化

Tableau Server 管理者は、ビューがモバイル デバイスではなくサーバー上でレンダリングされるタイミングを制御して、パフォーマンスを最適化できます。タイミングは、マーク、行、列などの数によって決まるビューの複雑性に依存します。ビューがシンプルであるほど、モバイル デバイスでビューをより速くレンダリングできます。ビューが複雑であるほど、Tableau Server に要求を送信し、サーバーの優れた計算機能を活用した方が速くなります。

サーバー管理者は、複雑性のしきい値を調節することで、モバイル デバイスでクライアント側レンダリングが発生するタイミングを構成できます。たとえば、ビューの表示が遅いと感じたら、モバイル デバイスのしきい値を下げることができます。または、しきい値を増やして Tableau Server に対する要求の数を減らすことができます。

既定では、モバイル デバイスの複雑性しきい値が 60 に設定されています。複雑性のしきい値を調整するには、Tableau サービス マネージャーのコマンドライン インターフェイスで次のように入力します。

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

たとえば、モバイルしきい値を 40 に変更するには、次のコマンドを入力します。

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

詳細については、Tableau Server ヘルプの次のトピックを参照してください。

- [クライアント側レンダリングの構成](https://help.tableau.com/current/server/ja-jp/browser_rendering.htm)
- [tsm configuration set のオプション](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm)