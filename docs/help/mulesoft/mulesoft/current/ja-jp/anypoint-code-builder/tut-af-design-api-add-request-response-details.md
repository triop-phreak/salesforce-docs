---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 126f0d987f68f33352e774c4cd2d823066ee8bc1622aeafdc513a09d70863bda
title: API 仕様へのサンプルの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/tut-af-design-api-add-request-response-details.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-design-api-add-request-response-details
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d9a92dc050296a7dadd17357661b7966ec3291b592d6d6e53b773fc2b6d2ad79
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# API 仕様へのサンプルの追加

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Exchange からの取得した、データ型と例の API フラグメントを American Flights API 仕様に追加します。その後、仕様の独自の例を作成し、応答のカスタムメッセージを追加します。

## [](#始める前に)始める前に

[American Flights API 仕様の設計](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-design-am-flights-api)のすべての手順を完了します。

## [](#exchange-からのフラグメントをプロジェクトに追加する)Exchange からのフラグメントをプロジェクトに追加する

フラグメントをプロジェクトディレクトリに追加して、フラグメントを仕様に含めることができるようにします。

- フライトの定義に対応するオブジェクトの ​**Training: American Flight Data Type (トレーニング: American Flight データ型)**​ フラグメント
- API から返されるデータの ​**Training: American Flights Example (トレーニング: American Flights の例)**​ フラグメント

フラグメントを追加する手順は、次のとおりです。

1. Anypoint Code Builder で American Flights API 仕様 (​`american-flights-api.raml`​) を開きます。
2. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
3. 次のコマンドを入力します。
    
    ```command
    MuleSoft: Add fragment dependency from Exchange
    ```
4. プロンプトが表示されたら、Anypoint Platform にログインして、アセットをダウンロードできるようにします。
5. **\[Search for Asset (アセットを検索)\]**​ 項目で、追加するデータ型アセットの名前を指定します。
    
    ```command
    Training: American Flight Data Type
    ```
6. **\[Assets From Exchange (Exchange のアセット)\]**​ メニューからアセットを選択します。
7. アセットの最新バージョン (​**v1.0.1**​ など) を選択します。
    
    IDE でフラグメントが連動関係として追加されます。プロセスが完了したら、\[Explorer\] の ​**\[Project Dependencies (プロジェクト連動関係)\]**​ 領域で ​`AmericanFlightDataType.raml`​ アセットを確認します。次に例を示します。
    
    !["\[Project Dependencies (プロジェクト連動関係)](/mulesoft/current/ja-jp/anypoint-code-builder/_images/tut-design-frag-in-proj-dependencies.png) での Exchange からのフラグメント"\]
    
    連動関係は、\[Explorer\] のプロジェクトディレクトリにある、プロジェクトの ​`exchange.json`​ ファイルにもリストされています。
8. コマンドパレットから別のフラグメントを追加します。
    
    ```command
    MuleSoft: Add fragment dependency from Exchange
    ```
9. 追加するアセットの名前を指定します。
    
    ```command
    Training: American Flights Example
    ```
10. **\[American Flights Example (American Flights の例)\]**​ アセットの最新バージョンを選択します。
    
    IDE でフラグメントが連動関係として ​**\[Project Dependencies (プロジェクト連動関係)\]**​ および ​`exchange.json`​ に追加されます。
11. [仕様にフラグメントを挿入する](#include-fragments)​に進みます。

## [](#include-fragments)仕様にフラグメントを挿入する

`!include`​ ディレクティブを使用してフラグメントを仕様に追加します。

- `AmericanFlight`​ データ型は ​`AmericanFlightDataType.raml`​ で定義します。
- `AmericanFlightsExample.raml`​ の例は、​`get`​ 要求に対する ​`200`​ 応答の例です。

フラグメントを含める手順は、次のとおりです。

1. \[Explorer\] のプロジェクトディレクトリから ​**american-flight-api.raml**​ を開きます。
2. 既存のコンテンツを次のコードで置き換えます。
    
    ```RAML
    #%RAML 1.0
    title: American Flights API
    
    types: (1)
      AmericanFlight: !include exchange_modules/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flight-data-type/1.0.1/AmericanFlightDataType.raml
    
    /flights:
      get:
        queryParameters:
          destination:
            required: false
            enum:
              - SFO
              - LAX
              - CLE
        responses:
          200:
            body:
              application/json:  (2)
                type: AmericanFlight[]
                examples: (3)
                  output: !include exchange_modules/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flights-example/1.0.1/AmericanFlightsExample.raml
    
      post:
    
      /{ID}:
        get:
    ```
    
    <table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><code>!include</code>​ を使用して、​<code>AmericanFlightDataType.raml</code>​ から ​<code>AmericanFlight</code>​ オブジェクトをデータ型として追加します
<div class="paragraph">
<p>組み込み関数を使用して、​<code>!include</code>​ ディレクティブと仕様ファイルからのファイルパスを挿入することもできます。次に例を示します。</p>
</div>
<div class="olist loweralpha">
<ol class="loweralpha" type="a">
<li>
<p><code>「AmericanFlight:&nbsp;」</code>​ (末尾のスペースを含む) と入力したら、Ctrl+Spacebar をクリックし、​<code>「!include」</code>​の入力を開始して、RAML ファイルのドロップダウンメニューから ​<code>[!include]</code>​ を選択します。次に例を示します。</p>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/anypoint-code-builder/_images/tut-api-include-directive.png" alt="RAML ドロップダウンメニューの Include ディレクティブ">
</div>
</div>
</li>
<li>
<p>同じプロセスに従って例を追加します。​<code>exchange_modules</code>​ ディレクトリを選択し、ステップごとに ​<code>AmericanFlightsDataType.raml</code>​ まで進みます。次に例を示します。</p>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/anypoint-code-builder/_images/tut-api-include-path.png" alt="RAML ドロップダウンメニューに含まれるパス">
</div>
</div>
</li>
</ol>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td>JSON (​<code>application/json</code>​) へのレスポンスボディの形式を設定し、応答の種別を ​<code>AmericanFlight</code>​ オブジェクトの配列 (​<code>AmericanFlight[]</code>​) として設定します</td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><code>AmericanFlightsExample.raml</code>​ の例を追加します</td>
</tr>
</tbody></table>
3. [フライト ID による Get 要求の例を作成して含める](#post-response-example)​に進みます。

## [](#post-response-example)フライト ID による Get 要求の例を作成して含める

post 応答の例を作成して仕様に含めます。

1. \[Explorer\] で空の領域を右クリックして、​`examples`​ という名前のフォルダーを作成します。
    
    ![コンテキストメニュー内で強調表示されている \[New Folder (新規フォルダー)\] オプション](_images/add-new-folder.png)
2. `examples`​ フォルダーを右クリックして、​`AmericanFlightExample.raml`​ という名前の新しいファイルを作成します。
    
    ![強調表示された AmericanFlightExample.raml ファイル](/mulesoft/current/ja-jp/anypoint-code-builder/_images/create-american-fligh-example-file.png)
3. 開いているファイルで次の例を追加します。
    
    ```raml
    #%RAML 1.0 NamedExample
    value:
        ID: 1
        code: ER38sd
        price: 400
        departureDate: 2017/07/26
        origin: CLE
        destination: SFO
        emptySeats: 0
        plane:
          type: Boeing 737
          totalSeats: 150
    ```
4. `american-flights-api.raml`​ ファイルに戻り、応答の ​`/{ID}/get`​ の下に一連の要素を作成します。
    
    ```raml
    #%RAML 1.0
    title: American Flights API
    
    types:
      AmericanFlight: !include exchange_modules/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flight-data-type/1.0.1/AmericanFlightDataType.raml
    
    /flights:
      get:
        queryParameters:
          destination:
            required: false
            enum:
              - SFO
              - LAX
              - CLE
        responses:
          200:
            body:
              application/json:
                type: AmericanFlight[]
      post:
    
      /{ID}:
        get:
          responses: (1)
            200:
              body: (2)
                application/json:
                  type: AmericanFlight
                  examples: (3)
                    output: !include examples/AmericanFlightExample.raml
    ```
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>200</code>​ コードの応答を追加します</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>get</strong>​ リクエストボディの JSON 形式と種別 (​<code>AmericanFlight</code>​) を指定します</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><code>/examples</code>​ ディレクトリからの例をリクエストボディのコンテンツとして追加します</td></tr></tbody></table>
5. [Post メソッドの例を作成する](#post-example)​に進みます。

## [](#post-example)Post メソッドの例を作成する

`post`​ 要求の例を定義します。

1. `/flights:post`​ メソッドへの要求では ​`AmericanFlight`​ 種別のオブジェクトが必要であることを指定します。
    
    ```raml
    #%RAML 1.0
    title: American Flights API
    
    types:
      AmericanFlight: !include exchange_modules/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flight-data-type/1.0.1/AmericanFlightDataType.raml
    
    /flights:
      get:
        queryParameters:
          destination:
            required: false
            enum:
              - SFO
              - LAX
              - CLE
        responses:
          200:
            body:
              application/json:
                type: AmericanFlight[]
      post:
        body: (1)
          application/json:
            type: AmericanFlight (2)
    
      /{ID}:
        get:
          responses:
            200:
              body:
                application/json:
                  type: AmericanFlight
                  examples:
                    output: !include examples/AmericanFlightExample.raml
    ```
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>post</code>​ メソッドの JSON 形式のボディを指定します</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><code>AmericanFlight</code>​ を ​<code>post</code>​ メソッドの種別として設定します</td></tr></tbody></table>
2. `/examples`​ フォルダーの下に ​`AmericanFlightNoIDExample.raml`​ という名前のファイルを作成し、そのファイルに次の例をコピーします。
    
    ```raml
    #%RAML 1.0 NamedExample
    value:
        code: ER38sd
        price: 400
        departureDate: 2017/07/26
        origin: CLE
        destination: SFO
        emptySeats: 0
        plane:
          type: Boeing 737
          totalSeats: 150
    ```
    
    新しいフライトレコードをシミュレートするために、この例では ​`ID`​ パラメーターを提供していません。
3. `american-flights-api.raml`​ ファイルで、この例を ​`post`​ メソッドへの応答として追加し、カスタムメッセージを含めます。
    
    5 の ​`!include`​ ディレクティブに注意してください。
    
    ```RAML
    #%RAML 1.0
    title: American Flights API
    
    types:
        AmericanFlight: !include exchange_modules/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flight-data-type/1.0.1/AmericanFlightDataType.raml
    
    /flights:
      get:
        queryParameters: (1)
          destination:
            required: false
            enum:
              - SFO
              - LAX
              - CLE
        responses: (2)
          200:
            body:
              application/json:
                type: AmericanFlight[]
                examples:
                  output: !include exchange_modules/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flights-example/1.0.1/AmericanFlightsExample.raml
    
      post:
        body:
          application/json:
            type: AmericanFlight
            examples: (3)
              input: !include examples/AmericanFlightNoIDExample.raml
        responses:
          201:
            body:
              application/json: (4)
                example:
                  message: Flight added (but not really)
    
      /{ID}:
        get:
          responses:
            200:
              body:
                application/json: (5)
                  type: AmericanFlight
                  examples:
                    output: !include examples/AmericanFlightExample.raml
    ```
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>目的地を選択します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>この目的地の ​<code>AmericanFlight</code>​ オブジェクトの配列を返します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><code>examples/AmericanFlightNoIDExample.raml</code>​ から ​<code>AmericanFlight</code>​ オブジェクトを投稿します。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><code>post</code>​ メソッドへの JSON 形式の応答でカスタムメッセージを指定します</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><code>examples/AmericanFlightExample.raml</code>​ からの例をネストされた ​<code>get</code>​ 要求への応答として追加します</td></tr></tbody></table>
4. [test-api-specification.adoc](#test-api-specification.adoc)に進み、API エンドポイントをテストします。