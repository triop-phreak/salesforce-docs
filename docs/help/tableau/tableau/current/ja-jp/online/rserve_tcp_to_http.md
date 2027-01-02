---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7741c5b1ff7c8fc4c3a4e469146cd70d92a7963b78850c2a35243c822ab504a
title: Rserve 接続を TCP から HTTP に移行する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/ja-jp/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce93f6305969b4ce502fa78eeb998a69b6a1fabe862ea0aa1a8fbd81747d3c64
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[メイン コンテンツに進む](#main-content)

# Rserve 接続を TCP から HTTP に移行する

2026 年 10 月 以降では、HTTP 経由で Rserve に接続できます。2026 年 10 月 以前では、Tableau はトランスポート レイヤー (TCP) でのみで Rserve と通信していました。HTTP 経由の Rserve 接続は[分析拡張機能 API](https://tableau.github.io/analytics-extensions-api/) を使用しているため、Tableau の TabPy やその他の分析拡張機能と同じ利点があります。

- [モデル計算](https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm#directly-query-external-analytics-models)および[関数エクスプローラー](https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm#custom-functions-explorer-for-deployed-models)にアクセスできます。
- 拡張機能へのシンプルなリクエストは最大 10 倍高速です。
- ペイロード制限が 6 MB から 100 MB に引き上げられます。
- リクエスト タイムアウトは 30 秒から 60 分に延長されます。

**注**: TCP 経由の Rserve には、非推奨となる日付は設定されていませんが、最終的には Rserve は HTTP 経由でのみ利用可能になります。今すぐ移行すると、HTTP 経由の Rserve のメリットがすぐに得られ、後で対応する必要がなくなります。

移行は 1 回限りのプロセスです。

1. [ステップ 1: Rserve の HTTP エンドポイントを設定する](#step1RserveHTTP)
2. [ステップ 2: Rserve 接続を置換または更新する](#step2RserveHTTP) - 次のいずれかを行います。
    - **新しい Rserve HTTP 接続を作成します**。このアプローチを使用すると、新しい Rserve 接続を作成してテストするときに、既存の接続をそのままにしておくことができます。ワークブックを 1 つずつ編集して、移行を完了する必要があります。
    - **既存の Rserve 接続を編集して HTTP を使用できるようにします**。このアプローチは高速ですが、HTTP を使用するすべてのワークブックの接続が自動的に更新されます。
3. (オプション) [ステップ 3: ワークブックの接続を更新する](#step3RserveHTTP) - 新しい Rserve HTTP 接続を作成する場合は、古い接続を使用しているワークブックを更新して、新しい接続が使用されるようにする必要があります。

分析拡張機能の構成に関する全般的な情報については、「」を参照してください。「[分析拡張機能を使用した接続の構成](https://help.tableau.com/current/online/ja-jp/config_r_tabpy.htm)」。[Tableau Cloud](https://help.tableau.com/current/online/ja-jp/config_r_tabpy.htm) または Tableau Server ([Linux](https://help.tableau.com/current/server-linux/ja-jp/config_r_tabpy.htm) | [Windows](https://help.tableau.com/current/server/ja-jp/config_r_tabpy.htm)) のヘルプの「」。ワークブックで分析拡張機能を使用する方法については、_Tableau Desktop と Web 作成のヘルプ_の「[分析拡張機能を使用した式の受け渡し](https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm)」を参照してください。

## ユーザーへの影響

Rserve 接続が HTTP に移行されると、作成者やビジネス ユーザーへの影響はほとんど、あるいはまったくなくなるはずです。パフォーマンスが向上して、関数エクスプローラーにより迅速にアクセスできること以外、分析エクスペリエンスは変わりません。既存のコンテンツは、接続が更新された後も引き続き動作します。

## ステップ 1: Rserve の HTTP エンドポイントを設定する

Rserve を TCP から HTTP に移行するには、既存の Rserve 接続を、分析拡張機能 API を介して機能する接続に置き換えます。分析拡張機能 API、特に `/info` および `/evaluate` エンドポイントを実装していれば、任意の方法を使用できます。

このセクションで説明している方法である [RestRserve](https://restrserve.org/) をお勧めします。または、R 統合として [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (以前は RStudio Connect) を使用することもできますが、その方法では既存のワークブックに変更を加える必要があります。

RestRserve を使用した例については、Tableau 分析拡張機能 API の GitHub サイトにある「[例 - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "GitHub の RestRserve の例")」(英語) を参照してください。

## ステップ 2: Rserve 接続を置換または更新する

新しい Rserve 接続では、既定で HTTP が使用されます。HTTP と TCP の間で接続を切り替えるには、Rserve 接続ダイアログの右上にある \[Use TCP (TCP を使用)\] または \[Use HTTP (HTTP を使用)\] をクリックします。オプションは、構成されている接続タイプによって異なります。既定の HTTP 接続では、ダイアログは次のように表示されます。

![\[Use TCP (TCP を使用)\] リンクが右上隅にあり、接続名、ホスト名、ポート、ユーザー名、パスワードの各フィールドが含まれている、\[New Rserve HTTP Connection (新しい Rserve HTTP 接続)\] ダイアログ。](Img/rserve-http-connection-dialog.png)

次の 2 つの方法のいずれかで HTTP Rserve 接続に切り替えます。

- **新しい接続の作成**: 既存の TCP 接続をそのまま残し、接続タイプを Rserve にして新しい接続を作成します (既定で HTTP になります)。
    
    このアプローチを使用すると、1 つまたは複数のワークブックで新しい接続を作成してテストし、期待どおりに機能することを確認できます。次に、各ワークブックを古い接続から新しい接続に切り替える必要があります。すべてのワークブックが新しい接続を使用するように更新されたら、古い接続を削除できます。
    
    詳細については、「[分析拡張機能を使用した接続の構成](https://help.tableau.com/current/online/ja-jp/config_r_tabpy.htm#configure-analytics-extensions-settings)」を参照してください。
    
    または
- **既存の接続の編集**: 既存の Rserve 接続を編集し、\[Use HTTP (HTTP を使用)\] をクリックして、接続を TCP から HTTP に変更します。
    
    このアプローチを使用すると、既存の Rserve 接続を編集して、すべてのワークブックを迅速に更新できます。編集後、既存の接続を使用しているすべてのワークブックは、HTTP で更新された接続を自動的に使用するようになります。
    
    **重要**: 既存の接続を編集すると、その接続を使用しているすべてのワークブックが直ちに HTTP に切り替えられます。そのため、既存の接続を編集する前に、1 つのワークブックを使用して新しい HTTP エンドポイントをテストする必要があります。

## ステップ 3: ワークブックの接続を更新する

既存の接続を編集するのではなく、新しい接続を作成した場合は、新しい HTTP 接続が機能することをテストして確認した後、Rserve 分析拡張機能を使用する各ワークブックで接続を更新してください。Desktop と Web 作成のヘルプの「」「」に記載されているステップに従って、接続を手動で更新することも、「[ワークブックの分析拡張機能の更新](https://help.tableau.com/current/api/rest_api/ja-jp/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection)」に記載されている API メソッドを使用して、プロセスを自動化することもできます。