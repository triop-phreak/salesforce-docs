---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 53dd613026211229f857a51d72dcb9877f62feb12f364d5c23fd502285b76f02
title: 管理する API の識別
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-governance/add-tags.md
canonical_url: https://docs.mulesoft.com/jp/api-governance/add-tags
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9212e706fc8882e9dc34c891b98915865610445d8958dc836abd8330caca981
description: MuleSoft Documentation Site
products:
  - API Governance
latest: true
---
# 管理する API の識別

API Governance プロファイルの検索条件を満たす API は​_管理対象 API_​ になります。 ガバナンスプロファイルを作成する前に、管理する API を特定して、次のことを確認します。

- 管理する必要がある API のみを管理している。
- API オーナーは準拠通知の受信を開始する前にガバナンスの準備ができている。

## [](#exchange-の-api-へのタグとカテゴリの追加)Exchange の API へのタグとカテゴリの追加

管理する API のセットを識別するには、Exchange で API アセットにタグとカテゴリを適用します。その後、ガバナンスプロファイルを作成するときにタグとカテゴリを検索条件として選択できます。

- アセットタグを追加するには、​[「Exchange でのアセットタグの追加と削除」](https://docs.mulesoft.com/jp/exchange/to-describe-an-asset#add-and-remove-asset-tags)​を参照してください。
- カテゴリを追加するには​[、「Exchange でのカテゴリの追加と削除」](https://docs.mulesoft.com/jp/exchange/to-describe-an-asset#add-and-remove-categories)​を参照してください。

## [](#select-and-add-tags)ガバナンスプロファイルでのタグの選択および追加

プロファイルを作成または更新する場合、タグのリストを絞り込み、ページに最初に表示されていないタグを見つけて選択できます。Exchange の API にまだ追加していないタグの名前をガバナンスプロファイルに追加することもできます。

プロファイルでタグを選択および追加する手順は、次のとおりです。

1. プロファイルを作成または更新するときに、​**\[Define Filter Criteria (検索条件の定義)\]**​ ページに移動します。
2. **\[General (一般)\] > \[Tags (タグ)\]**​ セクションを展開します。
    
    最もよく使用されるタグがデフォルトで表示されます。
3. 検索項目でタグ名の入力を開始して、タグのリストを絞り込みます。
4. 使用する必要があるタグが表示されない場合は、検索項目でタグ名を入力し、Enter キーを押してタグを追加します。

## [](#関連情報)関連情報

- [指定された API へのガバナンスルールセットの適用](https://docs.mulesoft.com/jp/api-governance/create-profiles)
- [API Governance の概要](https://docs.mulesoft.com/jp/api-governance/)