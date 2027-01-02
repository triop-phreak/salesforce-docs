---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 597775be3effdae05590b34905cc643530634e5973b1d94709492be9fb04300e
title: サイトの可用性
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78bb610dc8ddb7fde8a89ab30b9f92b39132702437b426dfa7e1bb09716cee00
description: Activate or suspend a Tableau Server site.
---
[メイン コンテンツに進む](#main-content)

# サイトの可用性

サイトのインポート失敗、またはサーバー管理者が一定期間サイトを一時停止するよう選択することにより、サイトが一時停止またはロックされる可能性があります。

サイトが一時停止された場合、サイトを有効化し、再度利用できるように設定できるのはサーバー管理者のみです。

**注**: サイトがロックされ、\[サーバー\] インターフェースから \[サイト\] ページにアクセスできない場合は、[tsm sites unlock](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_sites_tsm.htm#TSMUnlock) コマンドを使用して状態をアクティブに変更してください。

## サイトを有効化または一時停止するには

1. サイト メニューで、\[すべてのサイトを管理\]、\[サイト\] の順にクリックします。
2. サイトを選択してから、\[アクション\] > \[有効化\] または \[一時停止\] を選択します。
    
    ![ドロップダウン メニューが開き、\[有効化...\] アクションが選択された Tableau サイトのリスト。](Img/sites_activate.png)