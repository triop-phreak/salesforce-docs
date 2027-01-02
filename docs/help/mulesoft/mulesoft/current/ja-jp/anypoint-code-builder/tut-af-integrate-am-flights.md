---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0173523b7870c8c3bb891a99b3760355bb06bd1636bca0ecc1543eb9a03575fa
title: American Flights プロセスの統合
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/tut-af-integrate-am-flights.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-integrate-am-flights
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a76c813bdf22007243224b40e22a6af523dba070182ee02e2f32570f87b30b3
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# American Flights プロセスの統合

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

最初に American Flights の例の基本インテグレーションを作成します。このインテグレーションは、American Flights API からの要求を処理するいくつかのロジックを提供する Mule アプリケーションです。

## [](#始める前に)始める前に

次の手順を実行します。

- [American Flights API 仕様の設計](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-design-am-flights-api) (API 仕様の作成から Exchange への仕様のパブリッシュまでのすべてのタスク)
- Postman や Advanced REST クライアントなどの REST クライアントのインストール。

## [](#mule-アプリケーションを作成する)Mule アプリケーションを作成する

American Flights の例のインテグレーションアプリケーションを開始します。

1. IDE のアクティビティバーで、​![](anypoint-code-builder::icon-ms-logo.png)​ (​**Anypoint Code Builder**​) アイコンをクリックします。
    
    ![VS Code アクティビティバーの MuleSoft アイコン](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-mulesoft-in-activity-bar.png)
2. **\[Quick Actions (クイックアクション)\]**​ から ​**\[Develop an Integration (インテグレーションを開発)\]**​ をクリックします。
    
    ![\[Getting started (使用開始)\] セクション内で強調表示されている \[Develop an Integration (インテグレーションを開発)\]リンク](_images/develop-integration-option-mat.png)
3. **\[Develop an Integration (インテグレーションを開発)\]**​ フォームにインテグレーションプロジェクトプロパティを入力します。
    
    ![インテグレーションプロジェクトを最初から作成します。](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-create-integration-scratch.png)
    
    1. **\[Project Name (プロジェクト名)\]**​ で​`「american-ws-anypoint-code-builder」`​と入力します。
    2. **\[Project Location (プロジェクトの場所)\]**​ で ​**\[Browse (参照)\]**​ を選択してホームディレクトリを選択します。
    3. **\[Create (作成)\]**​ で、​**\[Empty Project (空のプロジェクト)\]**​ を選択します。
    4. **Mule Runtime**​ および ​**Java**​ バージョンを選択します。
        
        Unresolved include directive in modules/ROOT/pages/tut-af-integrate-am-flights.adoc - include::anypoint-code-builder::partial$acb-runtime-java.adoc\[\]
4. **\[Create Project (プロジェクトを作成)\]**​ をクリックします。
    
    IDE では、プロジェクト用に選択した Mule Runtime バージョンまたは Java バージョンをダウンロードする必要がある場合に通知が表示されます。Mule Runtime は ​`${user.home}/AnypointCodeBuilder/runtimes`​ にダウンロードされ、選択した Java バージョンは ​`${user.home}/AnypointCodeBuilder/java`​ にダウンロードされます。
5. [HTTP リスナー操作と Set a Payload の設定](#configure)​に進みます。

## [](#configure)HTTP リスナー操作と Set a Payload の設定

リスナーの目的はフローをトリガーすることです。Set Payload でインテグレーション用の一部のテストデータを提供します。

1. プロジェクトのキャンバスおよび設定 XML が開いていない場合、\[Explorer\] から ​`american-ws-anypoint-code-builder.xml`​ に移動します。
    
    ![Mule フローと Mule 設定ファイルの視覚表現領域に表示されている american-ws-anypoint-code-builder.xml ファイル](/mulesoft/current/ja-jp/anypoint-code-builder/_images/empty-canvas-state.png)
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>キャンバスでは、Mule フローまたはサブフローを視覚的に表現する領域が提供されます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>設定 XML エディターには、Mule アプリケーションの設定ファイルが表示されます。</td></tr></tbody></table>
2. キャンバスで ​**\[Build a Flow (フローをビルド)\]**​ を選択して、Mule インテグレーションアプリケーション内で空のフローを作成します。
3. キャンバスまたは設定 XML からフローのデフォルト名を変更します。
    
    - キャンバスから
    - 設定 XML から
    
    **\[Flow name1 (フロー 名前 1)\]**​ をクリックして Flow コンポーネントの設定パネルを開き、フロー名を ​`getFlights`​ に変更し、チェックマークをクリックして新しい名前を設定します。
    
    ![キャンバスからフローの名前を変更。](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-flow-name-ui.png)
    
    フローのデフォルトの名前 (​`name1 (名前 1)`​) を ​`getFlights`​ に置き換えます。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">自動的に生成されたフロー要素</th>
<th class="tableblock halign-left valign-top">名前変更されたフロー要素</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-XML hljs" data-lang="XML">&lt;flow name="name1" &gt;

&lt;/flow&gt;</code></pre>
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-XML hljs" data-lang="XML">&lt;flow name="getFlights" &gt;

&lt;/flow&gt;</code></pre>
</div>
</div></div></td>
</tr>
</tbody>
</table>
4. HTTP Listener コンポーネントを設定 XML に追加します。
    
    1. キャンバスの ​**Flow**​ コンポーネントの後で ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-plus.png)​ (​**\[Add component (コンポーネントを追加)\]**​) アイコンをクリックします。
        
        ![フロー内で強調表示されているプラスアイコン](/mulesoft/current/ja-jp/anypoint-code-builder/_images/main-tutorial-add-first-http-listener.png)
    2. **\[HTTP\]**​ の検索結果から ​**\[Listener\]**​ を選択します。
        
        ![\[Add Component (コンポーネントを追加)\] セクション内で強調表示されている Listener コンポーネント](_images/main-tutorial-add-first-listener.png)
        
        設定 XML ファイルでは HTTP リスナーの XML が ​`<flow/>`​ 要素に追加されます。次に例を示します。
        
        ```XML
        <flow name="getFlights" >
          <http:listener path="" config-ref="" doc:name="Listener" doc:id="ojzfry" />
        
        </flow>
        ```
5. 設定 XML で、<flow> 開始タグの前にカーソルを置いて​`「http」`​と入力します。
6. 組み込み ​`<http:listener-config/>`​ スニペットを選択します。
    
    ![設定 XML メニュー内で強調表示されている http:listener-config](/mulesoft/current/ja-jp/anypoint-code-builder/_images/add-http-config-snippet.png)
    
    スニペット XML の例:
    
    ```xml
    <http:listener-config name="HTTP_Listener_config" >
      <http:listener-connection host="0.0.0.0" port="8081" />
    </http:listener-config>
    ```
    
    メニュー内では、スニペットは ​_2 次元_​ボックスアイコンで表されている部分的に設定された Mule コンポーネントです。3 次元ボックスアイコンは、事前設定されていない基本コンポーネント XML 用に予約されています。コードスニペットについての詳細は、[コードスニペットの操作](https://docs.mulesoft.com/jp/anypoint-code-builder/int-work-with-code-snippets)を参照してください。
7. 設定 XML で、HTTP リスナー設定 ​`<http:listener-config/>`​ の属性を設定します。
    
    ```xml
    <http:listener-config name="inbound-request" doc:name="Listener Config" doc:id="b5c62f-a84a3a">
      <http:listener-connection host="0.0.0.0" port="8081"/>
    </http:listener-config>
    ```
    
    `<http:listener-config/>`​ とその子要素 ​`<http:listener-connection/>`​ で、属性を例で指定された値に設定します。
    
    `[name (名前)]`​ 属性が ​`inbound-request`​ に変更されています。​`doc:id`​ はランダムに生成されます。変更する必要はありません。
8. HTTP リスナー設定の属性を設定します。
    
    - キャンバスから
    - 設定 XML から
    
    **\[Listener\]**​ 操作をクリックして、その設定パネルを開き、HTTP Listener の属性を次の値に設定します。
    
    ![設定パネルを使用した Listener 操作の設定。](/mulesoft/current/ja-jp/anypoint-code-builder/_images/tut-int-listener-component-ui.png)
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>操作名を ​<code>HTTP /flights</code>​ に変更します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>設定参照ドロップダウンメニューから ​<code>[inbound-request]</code>​ を選択します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><strong>[Path (パス)]</strong>​ 属性を ​<code>[flights (フライト)]</code>​ に設定します。</td></tr></tbody></table>
    
    `<http:listener/>`​ で、属性を例で指定された値に設定します。
    
    ```xml
    <flow name="getFlights">
        <http:listener path="flights" config-ref="inbound-request" doc:name="HTTP /flights" />
    </flow>
    ```
9. キャンバスから、HTTP Listener 操作の後に Set Payload コンポーネントを追加します。
10. Set Payload コンポーネント属性を設定します。
    
    - キャンバスから
    - 設定 XML から
    
    \[Set Payload\] コンポーネントをクリックして、その設定パネルを開き、属性を次の値に設定します。
    
    ![設定パネルを使用した Set Payload コンポーネントの設定。](/mulesoft/current/ja-jp/anypoint-code-builder/_images/tut-int-set-payload-component-ui.png)
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>コンポーネント名を ​<code>Set Response</code>​ に変更します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>[Value (値)]</strong>​ 属性を ​<code>[Flight info (フライト情報)]</code>​ に設定します。</td></tr></tbody></table>
    
    `<set-payload/>`​ で、属性を例で指定された値に設定します。
    
    ```xml
    <http:listener-config name="inbound-request" doc:id="b5c62f-a84a3a">
        <http:listener-connection host="0.0.0.0" port="8081" />
    </http:listener-config>
    
    <flow name="getFlights" >
      <http:listener path="flights" config-ref="inbound-request" doc:name="HTTP /flights" doc:id="htprur" />
      (1)
      <set-payload value="Flight info" doc:name="Set Response" doc:id="e43e98-1a9a01"/>
    </flow>
    ```
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>value</code>​ 属性を​<code>「Flight info」</code>​ (フライト情報) に設定し、​<code>doc:name</code>​ を​<code>「Set Response」</code>​ (応答を設定) に設定します。</td></tr></tbody></table>
11. 設定 XML の ​`<http:listener-config/>`​ の前で ​**\[Test Connection (接続をテスト)\]**​ をクリックし、HTTP リスナー接続を確認します。
    
    UI では次の状況が提供されます。
    
    - **Verifying connection inbound-request (接続のインバウンド要求を検証中)**​: テストが進行中であることを示します。
    - **Connection is valid (接続は有効)**​: 正常に接続されていることを示します。
    - **Invalid Connection Got status code: 500 when trying to resolve a Mule Runtime operation (Mule Runtime 操作を解決しようとしているときに無効な接続で状況コード 500 を取得)**​: 接続エラーを示します。
        
        一般的なコード ​`500`​ エラーは、​`[port 8081: Address already in use (ポート 8081: アドレスはすでに使用中)]`​ です。ポート競合の場合、別のポート (​`8082`​ など) を設定して設定をリセットします。
12. **\[Connection is valid (接続は有効)\]**​ メッセージを受け取ったら、​[デバッグモードでアプリケーションを実行する](#run)​に進みます。

## [](#run)デバッグモードでアプリケーションを実行する

1. \[Run and Debug (実行とデバッグ)\] パネルを開きます。
    
    手順を表示
    
    - アクティビティバーの ​![](anypoint-code-builder::icon-run-debug.png)​ (​**Run and Debug (実行とデバッグ)**​) アイコンをクリックする。
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+d
        - Windows: Ctrl+Shift+d
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Run (実行)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Run (実行)\]**​ を選択する。
2. **\[Debug Mule Application (Mule アプリケーションをデバッグ)\]**​ で ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-start-debug.png)​ (​**\[Start Debugging (F5) (デバッグを開始 (F5))\]**​) アイコンをクリックします。
    
    ![デバッガーを実行します。](/mulesoft/current/ja-jp/anypoint-code-builder/_images/run-debugger.png)
    
    Anypoint Code Builder で Maven を使用してアプリケーションが構築され、埋め込み Mule Runtime Engine にデプロイされます。
    
    **\[Run (実行)\]**​ > ​**\[Start without Debugging (デバッグなしで実行)\]**​ を使用すると、エラーが発生します。 Unresolved include directive in modules/ROOT/pages/tut-af-integrate-am-flights.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]
    
    ```terminal
    *******************************************************************************
    * - -  + APPLICATION + - -   *   - - + DOMAIN + - -      * - - + STATUS + - - *
    *******************************************************************************
    * american-ws-anypoint-code-builder-1.0.0-SNAPS * default   * DEPLOYED        *
    *******************************************************************************
    ```
3. [アプリケーションをテストする](#test)​に進みます。

## [](#test)アプリケーションをテストする

IDE のターミナルを使用してフローをトリガーします。

1. `/flights`​ エンドポイントへの URL を使用してターミナルから ​`curl`​ コマンドを実行し、フローをトリガーします。
    
    ```URI
    curl http://0.0.0.0:8081/flights
    ```
    
    詳細は、​[「フローをトリガーする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-trigger-flows#trigger-flow)​を参照してください。
2. REST クライアントまたはブラウザーで応答 ​**\[Flight info (フライト情報)\]**​ がないかを確認します。
    
    この応答を受け取っていない場合、または接続エラーを受け取った場合、XML 設定を見直して、アプリケーションがデプロイされていることを確認し、HTTP リスナー接続を再確認します。
3. **\[Flight info (フライト情報)\]**​ 応答を受け取ったら、​[アプリケーションを停止する](#stop)​に進みます。

## [](#stop)アプリケーションを停止する

1. Anypoint Code Builder のツールバーから停止アイコンを選択します。
    
    ![ツールバー内で強調表示されている停止アイコン](/mulesoft/current/ja-jp/anypoint-code-builder/_images/stop-mule-application.png)
2. [アプリケーションからデータベースへの接続](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-integrate-connect-to-a-db)に進み、Exchange からコネクタをインポートして、American Flights API のフライトに関するデータを返す既存のデータベースに接続します。