---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efdb3f916532b3601f508162f2cb2cc15cb16d58e5e09da84fcd6c51218e3813
title: Einstein Discovery 統合の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/online/ja-jp/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b45fccddee4f205d6e76a95c097f8bf87593b0ea92fbdf4788ceedd8d42db5fa
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# Einstein Discovery 統合の構成

2021 年 3 月以降、Tableau Cloud では Einstein Discovery との統合をサポートしています。ダッシュボードの作成者と閲覧者が Einstein Discovery の予測を利用できるようになりました。バージョン 2021.2.0 以降では、Web 上でフローを作成するときに Einstein Discovery 予測も利用できるようになりました。

Tableau の Einstein Discovery は [salesforce.com](http://salesforce.com/) が提供しています。適用条件については、[salesforce.com](http://salesforce.com/) との契約を確認してください。

Tableau における Einstein Discovery 予測の使用方法 (ライセンス発行とパーミッションの要件を含む) については、Tableau Desktop および Web 作成ヘルプの「[Tableau の Einstein Discovery 予測の統合](https://help.tableau.com/current/pro/desktop/ja-jp/einstein_discovery_predictions.htm)」を参照してください。予測をフローに追加する方法については、[「Einstein Discovery 予測をフローに追加する」](https://help.tableau.com/current/prep/ja-jp/prep_predictions.htm)を参照してください。

## Einstein Discovery ダッシュボード拡張機能

Einstein Discovery のダッシュボード拡張機能を使用すると、ワークブックの作成者は Tableau で予測をリアルタイムに表示できます。ダッシュボード拡張機能は、Tableau ワークブックのソース データと、Salesforce にデプロイされた Einstein Discovery を利用したモデルを使用して、インタラクティブにオンデマンドで予測を提供します。

Tableau Cloud サイトの構成では、保存された Oauth アクセス トークンはデフォルトで許可されているため、Einstein Discovery をホストする Salesforce 組織側で、クロスオリジン リソース シェアリング (CORS) を構成するステップだけが必要です。これには、Salesforce 組織のパーミッションが必要です。必要なライセンスとパーミッションの詳細については、「[アクセス要件 - Einstein Discovery](https://help.tableau.com/current/pro/desktop/ja-jp/einstein_discovery_predictions.htm#Requirem)」を参照してください。Salesforce で CORS を構成するための詳細については、「[Salesforce.com で CORS を構成して、Einstein Discovery を Tableau Cloud に統合する](https://help.tableau.com/current/online/ja-jp/config_cors_sfdc.htm)」を参照してください。

## Einstein Discovery 分析拡張機能

Einstein Discovery 分析拡張機能を使用すると、Tableau の計算フィールドに予測を直接埋め込むことができます。Salesforce にデプロイされたモデルからの予測をテーブル計算スクリプトで要求するには、関連する予測 ID とモデルに必要な入力データを渡します。Salesforce の Model Manager を使用して Tableau のテーブル計算スクリプトを自動生成し、そのスクリプトを Tableau ワークブックで使用できるように計算フィールドに貼り付けます。

Tableau Cloud サイトの構成では、保存された Oauth アクセス トークンはデフォルトで許可されているため、Einstein Discovery をホストする Salesforce 組織側で、クロスオリジン リソース シェアリング (CORS) を構成するステップだけが必要です。これには、Salesforce org の管理者パーミッションが必要です。詳細については、「[Salesforce.com で CORS を構成して、Einstein Discovery を Tableau Cloud に統合する](https://help.tableau.com/current/online/ja-jp/config_cors_sfdc.htm)」を参照してください。

## Einstein Discovery Tableau Prep の拡張機能

_バージョン 2021.2.0 以降の Tableau Server および Tableau Cloud でサポートされています_

Einstein Discovery Tableau Prep の拡張機能を使用すると、ユーザーは Web 上でフローを作成するときに、Einstein 予測をフローに直接埋め込むことができます。

Tableau Cloud サイト構成では、保存された OAuth アクセス トークンがデフォルトで許可されているため、必要なステップはサーバーに対して Tableau Prep 拡張機能を有効にすることだけです。これには、Salesforce org の管理者パーミッションが必要です。詳細については、[「Tableau Prep 拡張機能の有効化」](https://help.tableau.com/current/server/ja-jp/web_author_flows.htm)を参照してください。

## このセクションの他の記事