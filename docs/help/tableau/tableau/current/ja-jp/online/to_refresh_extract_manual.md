---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 810c17faa994a2155983c51ec9caaa2191da64e8314cbf9a307750df0d1e059f
title: 手動での更新タスクの開始
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 546fd4a6fc3b89d5119c0551903c0c5d160faf55cd2754ef440076cf6de645b3
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[メイン コンテンツに進む](#main-content)

# 手動での更新タスクの開始

ほとんどのクラウド データ プロバイダーでホストされているデータの抽出は、Tableau Cloud で直接更新できます。設定したデータ ソースの Tableau Bridge から更新を実行できます。

データ ソースで更新がスケジュールされている場合、手動で更新を実行してもスケジュールには影響しません。

## Tableau Cloud で更新を実行する

1. データ ソースがパブリッシュされる Tableau Cloud サイトにサインインします。
2. \[データ ソース\] ページで、更新するデータ ソースの横にある \[その他のアクション\] アイコン (…) を選択し、メニューから \[今すぐ抽出を更新\] を選択します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/data_source_refresh_manual_221x707.png)
3. \[今すぐ抽出を更新\] で、\[増分更新\] または \[完全更新\] をクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/data_source_refresh_now_617x132.png)

増分更新

このオプションでは、新しいデータのみをフェッチして抽出に追加するため、ダウンロード時間が短縮されます。

完全更新

このオプションでは、データ抽出全体が最初から再構築されるため、時間がかかり、データベースのコストが高くなる可能性があります。

**注:** スケジュール済みの更新があるデータ ソースでは、サイト管理者が更新を \[タスク\] > \[抽出更新\] ページの \[アクション\] メニューから実行することもできます。

## Tableau Bridge クライアントで更新を実行する

Windows システム トレイから Tableau Bridge を開き、データ ソースの \[今すぐ実行\] アイコン (![](/tableau/current/ja-jp/online/ja-jp/Img/to_sync_runnow_icon.png)) を選択します。