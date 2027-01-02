---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4347549e343bd08ac4f1e0138f123cd3abd48584f99dcb09f7904d463a24e728
title: 公開ポータルへの API のパブリッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/to-share-api-asset-to-portal.md
canonical_url: https://docs.mulesoft.com/jp/exchange/to-share-api-asset-to-portal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d28419d42abb11f78faf7d00c8ced39486aa1b26ca2a2050257681ea021ea017
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# 公開ポータルへの API のパブリッシュ

組織の公開ポータルを使用して、組織内外の開発者が表示および使用するための API アセットをパブリッシュします。

公開ポータルは、ポータルの URL を使用するすべてのユーザーに表示されます。公開ポータルの URL は ​`https://anypoint.mulesoft.com/exchange/portals/Domain_Name/`​ で始まります。

`Domain_Name`​ は、Anypoint アクセス管理の ​[**\[Organization (組織)**](https://docs.mulesoft.com/jp/access-management/organization#organization-page)​ ページ\]​に表示されるドメイン名に置き換えます。

## [](#アセットパブリッシュを制御する権限)アセットパブリッシュを制御する権限

組織の Exchange 管理者は、公開ポータルにアセットを追加したり、公開ポータルからアセットを削除したりします。

「Exchange Administrator (Exchange 管理者)」権限をユーザーに付与するか、Anypoint アクセス管理を使用してユーザーの権限を失効させたりします。

詳細は、​[「ユーザーアクセス権限の設定」](https://docs.mulesoft.com/jp/exchange/to-set-permissions)​を参照してください。

## [](#公開ポータルにアセットを追加する)公開ポータルにアセットを追加する

アセットをポータルに追加して公開する手順は、次のとおりです。

ポータルにアセットを追加しても、アセットは削除されません。引き続き内部で使用することができます。

1. API アセットを選択して詳細を表示します。
2. **\[Share (共有)\]**​ をクリックして ​**\[Public - Publish it on the public portal (公開 - 公開ポータルでパブリッシュ)\]**​ を選択します。
3. 公開ポータルでパブリッシュするアセットのバージョンを選択します。
4. **\[保存\]**​ を選択します。

何も起こらない場合は、ブラウザーを更新して再度ログインし、アセットを追加し直します。

## [](#公開ポータルからアセットを削除する)公開ポータルからアセットを削除する

ポータルからアセットを削除して非公開にする手順は、次のとおりです。

ポータルからアセットを削除しても、アセットは削除されません。アセットは引き続き内部で使用することができます。

1. Exchange でアセットを選択して ​**\[Share (共有)\]**​ をクリックします。
2. **\[Public - Publish it on the public portal (公開 - 公開ポータルでパブリッシュ)\]**​ を選択します。
3. バージョンのチェックボックスをオフにします。
    
    アセットのバージョンが ​**\[Private (非公開)\]**​ に設定されます。
4. **\[保存\]**​ を選択します。
5. Exchange で、ブラウザー画面を更新します。
    
    アセットの ​**\[Overview (概要)\]**​ の ​**\[Visibility (表示)\]**​ 設定が ​**\[Private (非公開)\]**​ になります。

## [](#関連情報)関連情報

- [公開ポータル](https://docs.mulesoft.com/jp/exchange/about-portals)
- [ユーザーアクセス権限の設定](https://docs.mulesoft.com/jp/exchange/to-set-permissions)