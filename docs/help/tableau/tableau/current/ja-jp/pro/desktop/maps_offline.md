---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9060863230c4795b25d2f9aaf46f26481f1be50e2a97fc1d1064ceeae89d5c8
title: マップの保存
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 258906148e68672883f2c8ac5cb84760ca020427a9177b04fcdf4f366698d27f
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# マップの保存

オンライン マップ プロバイダーを使用してマップ ビューを作成する場合、地図を構成しているイメージは Tableau によってキャッシュに保存されます。これによって、引き続き分析する場合に地図が取得されるのを待つ必要はありません。また、地図を保存することによって、オフラインのときもある程度の作業ができます。詳細については、[バックグラウンド マップの選択](https://help.tableau.com/current/pro/desktop/ja-jp/maps_mapsources.htm)を参照してください。

地図のキャッシュは、インターネット一時ファイルに保存されるため、ブラウザーの一時ファイルを削除するといつでもクリアできます。

保存されているマップ イメージと凡例は、約 30 日間有効です。この期間を経過すると、Tableau は保存済みのイメージを使用せず、再度接続して更新された地図を取得するように求めるメッセージが表示されます。これによって、マップ イメージが古くなることを防ぎます。