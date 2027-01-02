---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 030a3574351f078d1937dbcb832d9d9eaf89c0546baa30266c7eeaea40e06068
title: American Flights API 仕様の設計
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/tut-af-design-am-flights-api.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-design-am-flights-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26779d7c8d347f6599fd59cbbeaebc55f1b4e411b7a9878b1a21172d27fcdc52
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# American Flights API 仕様の設計

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder を使用して、American Flights API という名前の REST API 仕様の例を作成します。この API では、Anypoint Exchange から取得した API フラグメントを再利用し、データ型と応答の例を作成し、API Console を使用して API をテストし、API をアセットとして Exchange にパブリッシュします。

すべての API 仕様タスクを完了したら、​[インテグレーション](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-integrate-am-flights)​内で仕様を​[実装](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-implement-am-flights-api)​します。詳細は、[American Flights アプリケーションの開発](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-amflights-overview)を参照してください。

## [](#prereqs)始める前に

- Web またはデスクトップ IDE をセットアップしてアクセスします。
    
    詳細は、[Anypoint Code Builder 入門](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)を参照してください。
- [ビジネスグループ](https://docs.mulesoft.com/jp/access-management/business-groups)​に精通します。
    
    API 仕様はビジネスグループに属します。

## [](#start-spec)American Flights API を開始する

American Flights API 仕様の作成を開始する手順は、次のとおりです。

1. IDE のアクティビティバーで、​![](anypoint-code-builder::icon-ms-logo.png)​ (​**Anypoint Code Builder**​) アイコンをクリックします。
    
    ![VS Code アクティビティバーの MuleSoft アイコン](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-mulesoft-in-activity-bar.png)
2. **\[Quick Actions (クイックアクション)\]**​ から ​**\[Design an API (API を設計)\]**​ をクリックします。
    
    ![MuleSoft パネルの \[Design an API (API を設計)\] へのリンク](_images/design-api-1.png)
    
    エラー ​**\[Mule DX API Component was not installed (Mule DX API コンポーネントがインストールされていません)\]**​ を受け取ったら、Mule Runtime が読み込まれてバックグラウンドプロセスが完了するまで待機します。バックグラウンドプロセスを監視するには、[プロジェクトの読み込みエラー](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-loading-errors)を参照してください。
3. 次の値を使用して API 仕様プロジェクトを設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">Field Value (項目値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Project Name (プロジェクト名)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>American Flights API</strong>​<br>
                    または、任意の同様の名前を指定します。名前は一意である必要があります。プロジェクトと仕様ファイルの名前は、指定した名前に基づきます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Project Location (プロジェクトの場所)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ホームディレクトリまたは作成する別のディレクトリ (<a href="https://docs.mulesoft.com/jp/anypoint-code-builder/start-add-folders" class="xref page">ホームディレクトリへのフォルダーの追加</a>を参照)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>API Type (API 種別)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>REST API</strong>​<br>
Anypoint Code Builder では、設計に REST API 種別がサポートされます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>API Specification Language (API 仕様言語)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>RAML 1.0</strong>​<br>
Anypoint Code Builder では、OAS (JSON)、OAS (YAML)、および RAML がサポートされます。</p>
</div></div></td>
</tr>
</tbody>
</table>
4. **\[Create Project (プロジェクトを作成)\]**​ を選択して、American Flights API プロジェクトファイル (​`american-flights-api.raml`​) を作成します。
    
    このファイル名は、プロジェクトに指定した名前に基づきます。
    
    ![American Airlines API のプロジェクト](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-api-project.png)
5. [RAML リソースとメソッドを追加する](#add-flight-resource)​に進みます。

## [](#add-flight-resource)RAML リソースとメソッドを追加する

American Flights API で仕様の設定を開始して、その ​**GET**​ メソッドを API Console から試行します。

1. 設定を開始する前に ​**Mule DX Server**​ への ​**\[Output (出力)\]**​ パネルを開いて、内部プロセスの進行状況を追跡します。
    
    パネルを開く手順は、次のとおりです。
    
    1. Cmd+Shift+u (Mac) または Ctrl+Shift+u (Windows) を押して \[Output (出力)\] パネルを開きます。
    2. パネルのドロップダウンメニューから ​**\[Mule DX Server\]**​ を選択します。
        
        詳細は、[出力パネルを開く](https://docs.mulesoft.com/jp/anypoint-code-builder/start-open-output-panel)を参照してください。
2. `american-flights-api.raml`​ で、​`/flights`​ エンドポイントと ​`get`​ メソッドの次の RAML コードをファイルに貼り付けます。
    
    ```raml
    #%RAML 1.0
    title: American Flights API
    
    /flights:
      get:
    ```
3. `get`​ の直下の次の行で Ctrl+Space を押して、使用可能なすべてのオプションを表示し、​`post`​ メソッドを選択します。
    
    ```RAML
    #%RAML 1.0
    title: American Flights API
    
    /flights:
      get:
      post:
    ```
4. API Console アイコンをクリックして、コンソールに仕様を表示します。
    
    ![get および post メソッドが含まれている仕様](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-api-console.png)
    
    1. API Console が読み込まれている間、​**\[Output (出力)\]**​ パネルで ​**Mule DX Server**​ を監視します。
    2. エディターで仕様ファイルをクリックして、API Console に仕様ファイルのエンドポイントを表示します。
    3. API Console にエンドポイントアイコンが表示されるまで待機します。
        
        API Console でのエンドポイントとメソッド:
        
        ![\[API Console\] 内で強調表示されている GET および POST メソッド](_images/get-post-methods-api-console.png)
5. [クエリパラメーターとネストされたリソースを追加する](#add-query-params-nested-resources)​に進みます。

## [](#add-query-params-nested-resources)クエリパラメーターとネストされたリソースを追加する

目的地に基づいてフライトを取得するために使用するネストされたリソース (​`/{ID}:`​) を追加し、目的地の省略可能なクエリパラメーター (​`queryParameters:`​) を ​`enum`​ 値のセットとして指定します。

1. RAML コンテンツを次の仕様で置き換えます。
    
    ```raml
    #%RAML 1.0
    title: American Flights API
    
    /flights:
      get:
        queryParameters:
          destination:
            required: false
            enum:
              - SFO
              - LAX
              - CLE
      post:
    
      /{ID}:
        get:
    ```
2. ネストされたリソースを API Console に表示します。
    
    ![ネストされたリソースが含まれる API Console](/mulesoft/current/ja-jp/anypoint-code-builder/_images/sub-methods-api-console.png)
3. [API 仕様へのサンプルの追加](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-design-api-add-request-response-details)に進みます。