---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7d02d9a9a8d230d27d2fdc56ca75146adec2f1386a5d764d62c42618f6f6e3d
title: サイトの可用性
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0787887829639f2991fe73fd4f40935ef5885a5d6a5647b06c668a87d8e066f9
description: Activate or suspend a Tableau Server site.
---
[メイン コンテンツに進む](#main-content)

# サイトの可用性

サイトのインポート失敗、またはサーバー管理者が一定期間サイトを一時停止するよう選択することにより、サイトが一時停止またはロックされる可能性があります。

サイトが一時停止された場合、サイトを有効化し、再度利用できるように設定できるのはサーバー管理者のみです。

**注**: サイトがロックされ、\[サーバー\] インターフェースから \[サイト\] ページにアクセスできない場合は、[tsm sites unlock](https://help.tableau.com/current/server-linux/ja-jp/cli_sites_tsm.htm#TSMUnlock) コマンドを使用して状態をアクティブに変更してください。

## サイトを有効化または一時停止するには

1. サイト メニューで、\[すべてのサイトを管理\]、\[サイト\] の順にクリックします。
2. サイトを選択してから、\[アクション\] > \[有効化\] または \[一時停止\] を選択します。
    
    ![ドロップダウン メニューが開き、\[有効化...\] アクションが選択された Tableau サイトのリスト。](Img/sites_activate.png)