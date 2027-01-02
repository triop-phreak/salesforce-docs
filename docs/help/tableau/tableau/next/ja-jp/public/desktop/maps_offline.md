---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2673a27f5a935b39564a968d418362cae9cc398f7c0f88d5e19d54ab123513a6
title: マップの保存
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9923f7ad63e9520b34dc9a5dc39b2f68952ddc9e1090603c11025dfa74d9f691
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# マップの保存

オンライン マップ プロバイダーを使用してマップ ビューを作成する場合、地図を構成しているイメージは Tableau によってキャッシュに保存されます。これによって、引き続き分析する場合に地図が取得されるのを待つ必要はありません。また、地図を保存することによって、オフラインのときもある程度の作業ができます。詳細については、[バックグラウンド マップの選択](https://help.tableau.com/v0.0/public/desktop/ja-jp/maps_mapsources.htm)を参照してください。

地図のキャッシュは、インターネット一時ファイルに保存されるため、ブラウザーの一時ファイルを削除するといつでもクリアできます。

保存されているマップ イメージと凡例は、約 30 日間有効です。この期間を経過すると、Tableau は保存済みのイメージを使用せず、再度接続して更新された地図を取得するように求めるメッセージが表示されます。これによって、マップ イメージが古くなることを防ぎます。