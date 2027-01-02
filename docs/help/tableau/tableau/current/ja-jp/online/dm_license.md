---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ba22be232030d9e796afc56f00553de5207a714780530cc4652b39a1dc34077
title: データ管理 のライセンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/ja-jp/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ff28db6713b5c23266bfa3dbb441e1b64ace4d0fe7d13aa132f7dc079a57307
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# データ管理 のライセンス

**重要:** 2024 年 9 月 16 日以降、Data Management は独立したアドオン オプションとしては利用できなくなりました。Data Management の機能をご利用いただけるのは、以前に Data Management をご購入いただいた場合、または、次の特定のエディションのライセンスを購入いただいている場合に限られます (Tableau Cloud で利用可能な Tableau Enterprise、Tableau Cloud+、Tableau+ Bundle、あるいは、Tableau Server で利用可能な Tableau Enterprise、Tableau Server+)。

データ管理 には、Tableau Catalog、Tableau Prep Conductor、仮想接続、およびデータ ポリシーが含まれます。以下のエディションに含まれています。

- **Tableau Server:** Enterprise、Server+
- **Tableau Cloud:** Enterprise、Cloud+、Tableau+ Bundle

詳細については、アカウント マネージャー問い合わせるか、Tableau [価格](https://www.tableau.com/ja-jp/pricing/teams-orgs)ページにアクセスしてください。

## Tableau Prep Conductor

Enterprise、Cloud+、または Tableau+ Bundle ライセンスを購入すると、Tableau Cloud サイトで Prep Conductor が自動的に有効になります。詳細については、「[Tableau Prep Conductor の Tableau Cloud サイトでの有効化](https://help.tableau.com/current/online/ja-jp/prep_conductor_configure_online.htm)」を参照してください。

- Tableau Cloud で Tableau Prep Conductor を使用するには、リソース ブロックが少なくとも 1 つ必要です。リソース ブロックの詳細については、[リソース ブロック](https://help.tableau.com/current/online/ja-jp/to_resource_blocks.htm)を参照してください。
- データ管理 がライセンス認証され有効になっていると、Tableau Server または Tableau Cloud でフローのスケジュールや監視ができます。
- データ管理 が削除されているか、非アクティブ化されている場合、または データ管理 のライセンスの期限が切れている場合は、フローをスケジュールする機能が無効になります。
- Tableau Server または Tableau Cloud のライセンスがまだアクティブで有効な場合は、Tableau Server REST API を使用してフローをダウンロードできます。詳細については、[「フロー メソッド」](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_flow.htm)を参照してください。

## Tableau Catalog

Enterprise、Cloud+、または Tableau+ Bundle ライセンスを購入すると、Catalog が自動的に有効になります。サイトが Standard からアップグレードされた場合、サイト管理者は Catalog を一度オンにする必要があります。詳細については、「[Tableau Catalog の有効化](https://help.tableau.com/current/online/ja-jp/dm_catalog_enable.htm)」を参照してください。

データ管理 がライセンス認証され有効になっていると、Tableau Catalog を使用して、データの検出、データ資産の整理、インパクト分析の実施、および Tableau コンテンツで使用されるデータの系列追跡を実行できます。

データ管理 が削除または非アクティブ化されるか、ライセンスが期限切れになると、Catalog 固有の情報が削除され、メタデータ API へのアクセスが削除されます。

## 仮想接続とデータ ポリシー

Enterprise、Cloud+、または Tableau+ Bundle ライセンスを購入すると、Tableau Cloud サイトで仮想接続とデータ ポリシーが自動的に有効になります。

- データ管理 がライセンス認証され有効になっている場合は、仮想接続を使用して、データへの中心的なアクセス ポイントを提供する共有可能なリソースを作成できます。また、一元的な行レベルのセキュリティを使用して、ユーザーのデータをフィルターできるデータ ポリシーを作成することもできます。
- データ管理 が削除されるか、非アクティブ化されるか、ライセンスが有効期限切れになると、情報はサーバーに残りますが、アクセスすることはできません。
- データ管理 が再度アクティブ化されると、情報はサーバーに復元され、アクセス可能になります。

## このセクションの他の記事