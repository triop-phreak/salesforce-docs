---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50780efcf900ec1049bb0f317ad5e178ffad3610bce77c501e0698f629ae46f6
title: ダッシュボードを埋め込む
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed_dashboard.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d068e0f35ed68f5f083d0d30b1ce7f51562c9f8eae93648f66c530a0feb4e60
description: Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ダッシュボードを埋め込む

> [!TIP]
> 
> Tableau Server 2022.3 以降と Tableau Cloud の埋め込みコードは、埋め込み API v3 を使用するように変更されました。デバイス固有のレイアウトとダッシュボードのサイズ調整に関する最新情報は、[埋め込み API ヘルプ](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html)の「[埋め込みオブジェクトとコンポーネントの構成](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_configure.html#table-of-properties-and-values-for-embedded-objects-and-components)」を参照してください。このトピックの情報は、埋め込みの以前のバージョン (Tableau JavaScript API v1 および v2 を使用) を対象としています。

埋め込みの以前のバージョンを使用したダッシュボードの埋め込み

Tableau ダッシュボードを独自の Web サイトや Wiki ページに埋め込み、iframe の画面サイズに基づいて異なるレイアウトで表示することができます。

- 使用デバイスにかかわりなく、ユーザーに正しいレイアウトを自動表示させるには、Tableau Desktop のダッシュボードでデバイス固有のレイアウトを作成します。正確なピクセル値の代わりに iframe の幅と高さの 100% を使用してそれを実行すると、Tableau Server と Tableau Cloud は iframe のサイズに基づいて正しいレイアウトを自動的に表示します (以下参照)。
- iframe のサイズにかかわりなく、常に特定のレイアウトを表示させるには、埋め込みコード内の `device` パラメーターを使用します。

以下の例では、埋め込みコードは幅 800 ピクセルで高さ 600 ピクセルのダッシュボードを表示します。正確な幅と高さの値は、ビューまたはダッシュボードの最上部の \[共有\] ボタンをクリックしたときに取得する既定の埋め込みコードの一部です。

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' **style='width: 800px; height: 600px;'** >
  <object class='tableauViz' width='**800**' height='**600**' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/Sales\_Dashboard' />		
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

この例では、ダッシュボードがデバイス固有のレイアウトを使用する部分で、div クラスの style 属性が削除され、幅と高さのオブジェクト クラス値が 100% で置き換えられています。大半の場合、つまり、幅と高さが CSS 内の他の場所で制御されることがない場合は、正しいレイアウトが表示されます。

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' >
  <object class='tableauViz' width='**100%**' height='**100%**' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/Sales\_Dashboard' />		
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

正しいレイアウトが表示されない場合は、埋め込みに使用している HTML ページに `<!DOCTYPE html>` タグがあるために、ページ本文を 100% にサイズ変更できなくなっている可能性があります ([詳細は後述の「スタック オーバーフロー」に関するページを参照してください](https://stackoverflow.com/questions/1966300/height-100-is-not-working-in-html-when-using-doctype-how-i-can-fix-this))。回避策として、HTML ページの本文に以下の行を追加する方法があります。

<style>
  html, body { height: 100% }
</style>

次の例では、埋め込みダッシュボードにデバイス固有のレイアウトがあることを想定しています。`device` パラメーターは`phone`に設定されています。これは、どのデバイスがダッシュボードを表示するかにかかわりなく、携帯電話用に作成されたレイアウトが表示されることを意味します。

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder'>
  <object class='tableauViz' width='100%' height='100%' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/Sales\_Dashboard' />
  <param name='device' value='**phone**' />			
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

## iframe ディメンションとデバイスのレイアウト

デバイスの表示するダッシュボード レイアウトは Tableau ビューが表示される iframe の極小寸法 (高さまたは幅) に基づきます。時折デスクトップ、タブレット、または携帯電話レイアウトが他の種別のデバイスに現れることがあります。例えば、デスクトップ コンピューターのディスプレイまたはブラウザー ウィンドウが小さければ、タブレット レイアウトが現れる可能性があります。

<table style="width: 100%;"><colgroup><col> <col></colgroup><tbody><tr><th style="text-align: left;">iframe の最小サイズの場合...</th><th style="text-align: left;">このデバイス レイアウトは次の場合に現れます...</th></tr><tr><td>500 ピクセル以下</td><td>携帯電話</td></tr><tr><td>501 ～ 800 ピクセル</td><td>タブレット</td></tr><tr><td>800 ピクセル超</td><td>Desktop</td></tr></tbody></table>

デバイス固有のレイアウトを使用してダッシュボードを作成する方法の詳細については、[異なるデバイス タイプのダッシュボード レイアウトの作成](https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_dsd_create.htm)を参照してください。