---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 778a8b4bdb6fee6e82558b7abbb13f9c472a756f9375bdc29638464c97dd069b
title: "チュートリアル: Database Connector と DataWeave を使用する Mule アプリケーションの作成"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/mule-app-tutorial.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/mule-app-tutorial
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f3716ba9aa95d21315b43ff86081eca1fb7e4da7cf0593e578555a979febf1bc
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# チュートリアル: Database Connector と DataWeave を使用する Mule アプリケーションの作成

ほとんどのインテグレーションでは、提供元から宛先に移動するときのデータの構造を変更する必要があります。Mule アプリケーション内で、Transform Message コンポーネントのドラッグアンドドロップインターフェースを使用して 1 つの項目または形式から別の項目または形式にデータをマップすることも、DataWeave スクリプト内でマッピングを手動で記述することもできます。通常、Mule アプリケーションは Studio でビルドしますが、Mule アプリケーション設定を XML で手動で記述することもできます。このチュートリアルでは、Studio を使用します。

小さなデータセットと Exchange で使用可能なトレーニング API を使用して、プロジェクトを作成し、API から異なる構造およびプロトコルへの変換マッピングを定義します。ドラッグアンドドロップを使用しますが、変換を定義する ​[DataWeave](https://docs.mulesoft.com/jp/mule-runtime/4.9/dataweave)​ コードも示しています。このチュートリアルを完了したら、独自のデータマッピングを作成する準備が整います。

## [](#前提条件)前提条件

データマッピングワークフローに集中できるように、MuleSoft ではいくつかのセットアップタスクを完了することをお勧めします。

1. Exchange で [\[Training: American Flights API (トレーニング: American Flights API)](https://anypoint.mulesoft.com/exchange/68ef9520-24e9-4cf2-b2f5-620025690913/training-american-flights-api/)\]​ に移動し、\[GET (取得)\] ボタンをクリックして JSON でサンプル応答を表示します。
    
    ![データが表示されているテスト環境の JSON 応答の例](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-json.png)
    
    この構造を変換します。
2. [Anypoint Studio](https://docs.mulesoft.com/studio/to-download-and-install-studio)​ をダウンロードしてインストールします。
3. [Anypoint Platform トライアルアカウント](https://anypoint.mulesoft.com/login/#/signin?apintent=exchange)​がない場合は作成します。
4. Postman や Advanced REST クライアントなどの REST API クライアントを選択します。このチュートリアルでは、Advanced REST クライアントを使用します。

## [](#ステップ-1-mule-4-プロジェクトを作成する)ステップ 1: Mule 4 プロジェクトを作成する

Mule アプリケーションが含まれるプロジェクトを作成します。

1. Anypoint Studio を開き、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. **\[Project Name (プロジェクト名)\]**​ を ​`dw-tutorial4-flights-ws`​ に設定します。
3. その他はすべてデフォルトのままにして、​**\[Finish (完了)\]**​ を選択してプロジェクトを作成します。

完了したら、​**Package Explorer**​ ウィンドウで新しいプロジェクトのコンテンツを確認します。

![メイン、テスト、リソースのディレクトリが表示されている Mule プロジェクト](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-package-explorer.png)

## [](#ステップ-2-mule-4-アプリケーションを作成して設定する)ステップ 2: Mule 4 アプリケーションを作成して設定する

今度は、API からデータを取得するために必要な要素を追加し、DataWeave を使用して異なる構造に変換します。

1. American Flights API をリスンするために HTTP Listener 操作を追加します。\[Mule Palette (Mule パレット)\] で、HTTP 操作を表示するために \[HTTP\] を選択し、Listener 操作をキャンバスまでドラッグします。
    
    ![Listener や Transform Message などのコンポーネントが表示されているパレットメニュー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-listener.png)
    
    \[Mule Palette (Mule パレット)\] に何も表示されない場合、Package Explorer で ​`src/main/mule`​ フォルダーのプロジェクトファイル ​`dw-tutorial4-flights-ws.xml`​ を開きます。
2. Listener 操作をダブルクリックしてそのプロパティタブを表示し、緑色のプラス記号をクリックして新しい設定を追加します。
    
    ![コネクタ設定に必要な設定が表示されている Mule の Listener 設定パネル](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-listener-properties.png)
3. HTTP Listener 設定ダイアログで、以下の値を追加します。
    
    - **Host (ホスト)**​: `0.0.0.0`
    - **Port (ポート)**​: `8081`
4. **\[OK\]**​ をクリックしてこれらの変更を保存し、ダイアログを閉じます。
5. Listener の \[General (全般)\] タブで、​**\[Path: (パス:)\]**​ 項目を ​`/flights`​ に変更します。変更は自動的に保存されます。
    
    ![パスおよびコネクタ設定の設定が表示されている Listener コンポーネントの設定パネル](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-path.png)
6. \[Mule Palette (Mule パレット)\] で、​**\[Add Modules (モジュールを追加)\]**​ を選択してモジュールおよびコネクタのリストを表示し、Database Connector を \[Mule Palette (Mule パレット)\] の左側までドラッグします。バージョンの選択を要求される場合があります。最新バージョンを選択します。
    
    ![Database、HTTP、APIKit for SOAP などの使用可能なモジュールが表示されている Mule インターフェースのパレットメニュー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-add-db1.png)
7. Database Connector が \[Mule Palette (Mule パレット)\] に追加され、その操作を表示できるようになります。Select 操作をフローまでドラッグします。
    
    ![Listener や Error handling などの要素が表示されている Mule フロー設定インターフェース](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-add-db2.png)
8. MuleSoft サンプル MySQL データベースからの応答をリスンするように Database 操作を設定しましょう。Select オペレーターをクリックしてそのプロパティタブを表示し、追加ボタン (緑色の十字) をクリックして \[Database Config (データベース設定)\] ダイアログを開きます。
9. ダイアログで Mule のサンプルデータベース値を選択または入力します。
    
    - Connection (接続): `MySQL Connection`
    - **Host (ホスト)**​: `mudb.learn.mulesoft.com`
    - **Port (ポート)**​: `3306`
    - **User (ユーザー)**​: `mule`
    - **Password (パスワード)**​: `mule`
    - **Database (データベース)**​: `training`
        
        ![ホスト、ポート、ユーザー、データベースの項目が表示されている MySQL 接続のデータベース設定パネル](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-db-values.png)
10. \[Database Config (データベース設定)\] ダイアログを表示したまま、​**\[Configure (設定)\] > \[Add Maven dependency (Maven 連動関係を追加)\]**​ を選択します。
11. **\[Pick a Maven dependency (Maven 連動関係を選択)\]**​ ダイアログで、​**\[Search Maven Central (Maven Central を検索)\]**​ 検索項目に ​`mysql-`​ と入力します。
12. 表示された項目から ​`mysql:mysql-connector-java`​ を選択します。
13. **\[Finish (完了)\]**​ を選択して \[Database Config (データベース設定)\] ダイアログに戻ります。
    
    ![MySQL 接続設定と必要な JDBC ドライバー情報が表示されているデータベース設定パネル](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-db-driver.png)
14. **\[Test Connection (接続をテスト)\]**​ を選択します。​`Test connection successful`​ メッセージが表示されます。このメッセージが表示されない場合、前のステップに戻り、エラーを探してください。
15. **\[OK\]**​ を選択して \[Database Config (データベース設定)\] ダイアログに戻ります。
16. Training: American Flights API からのすべてのフライトを返すクエリを作成します。
    
    1. まだ開いていない場合、Select 操作をクリックしてそのプロパティタブを表示します。
    2. クエリ項目で select ステートメントを追加します: `SELECT * FROM american`​。変更は自動的に保存されます。
        
        ![SQL テキストが表示されているデータベースクエリセットアップ](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-select-query.png)
17. さらに設定をテストするには、プロジェクトを実行します。フローが定義されているキャンバスを右クリックして、​**\[Run Project dw-tutorial4-flights-ws (プロジェクト dw-tutorial4-flights-ws を実行)\]**​ を選択できます。
18. \[Console (コンソール)\] タブを確認し、アプリケーションが実行されたら REST API クライアントを開きます。
19. クライアントで、要求を ​`http://localhost:8081/flights/`​ に送信します。この時点で、アプリケーションは American Flights API に対するクエリから受け取ったデータを処理できないため、​`500 Server Error`​ メッセージを返します。このエラーに対処するため、トレーニングの次のセクションでフローに Transform コンポーネントを追加します。
    
    ![変換プロセスのサポートされていないソース種別に起因するサーバーエラーを示すエラーメッセージ](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-object.png)

これでアプリケーションがセットアップされたため、JSON を必要とするサービスでコンシュームできるようにデータを JSON に変換する準備ができました。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">アプリケーションで指定されたポートをふさぐ可能性があるオーファンプロセスが誤って作成されるのを防ぐために、Mule アプリケーションは実行されたままにしておいてください。</td></tr></tbody></table>

## [](#ステップ-3-dataweave-データ変換を作成してテストする)ステップ 3: DataWeave データ変換を作成してテストする

これで Mule アプリケーションが機能し、Training: American Flights API をリスンするようになたため、Transform Message コンポーネントを追加し、DataWeave のドラッグアンドドロップインターフェースを使用して Mule オブジェクトから JSON への変換を定義します。

1. \[Mule Palette (Mule パレット)\] で \[Core (コア)\] を選択し、\[Transform Message\] コンポーネントを見つけます。
    
    ![Database、HTTP、Batch などのコンポーネントが表示されているパレットメニュー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-add-transform.png)
2. \[Transform Message\] をキャンバスの Select 操作の右側までドラッグアンドドロップします。
    
    ![Listener や Transform Message などのフライトサービスワークフローのコンポーネントが表示されている Mule のビジュアルエディター](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-canvas.png)
3. \[Transform Message\] コンポーネントをクリックしてグラフィカルビューとソースコードビューを表示します。
    
    ![入力および出力メタデータを定義するオプションが表示されている空のデータ変換インターフェース](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-dw-blank-palette.png)
    
    - 左側は入力および出力のメタデータ構造のグラフィカルビューです。マッピングは中央の線とノードポイントで表現されます。
    - 右側は同じ構造およびマッピングのコードビューです。コードビューとグラフィカルビューでは同期が保たれます。
4. コードビューで、行 2 の出力タイプを ​`application/java`​ から ​`application/json`​ に変更し、行 4 および 5 の括弧を ​`payload`​ に置き換えます。
    
    ![JSON 出力構造を定義する項目が表示されている DataWeave 変換インターフェース](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-dw-palette.png)
5. 変更内容を保存して、プロジェクトを再デプロイします。
6. REST クライアントで GET 要求を送信し、この変更内容をテストします: `GET http://localhost:8081/flights`​。
    
    ![メソッド、URL、ヘッダーが表示されている HTTP 要求セットアップ](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-json1.png)
    
    DataWeave スクリプトの 2 つの単語だけを使用して、Mule オブジェクトを JSON に変換しました。次に、既存のデータを API から提供した例に基づくデータ構造にマップします。この例は、もう 2 つ目のサービスが Training: American Flights API からデータをコンシュームする必要があることを示しています。
7. \[Transform Message\] の \[Output (出力)\] パネルで、​**\[Define metadata (メタデータを定義)\]**​ を選択して ​**\[Select metadata type (メタデータ型を選択)\]**​ ダイアログを開きます。
8. **\[Add (追加)\]**​ を選択して ​**\[Create new type (新しい型を作成)\]**​ ダイアログを開きます。
9. `american_flights_json`​ を入力して ​**\[Create type (型を作成)\]**​ を選択します。
    
    ![単純型とユーザー定義型のオプションが表示されている、メタデータ型を選択するためのインターフェース](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-empty-type.png)
10. **\[Select metadata type (メタデータ型を選択)\]**​ ダイアログで、型を ​**\[JSON\]**​ に設定します。
11. \[Type (型)\] の下のドロップダウンで、​**\[Schema (スキーマ)\]**​ を ​**\[Example (例)\]**​ に変更します。
12. 次の内容をコピーしてファイルに貼り付け、ローカルマシンまたは環境で保存します。ファイルに ​`american-flights-example.json`​ という名前を付けます。
    
    ```json
    [{
    	"ID": 1,
    	"code": "ER38sd",
    	"price": 400.00,
    	"departureDate": "2016/03/20",
    	"origin": "MUA",
    	"destination": "SFO",
    	"emptySeats": 0,
    	"plane": {
    		"type": "Boeing 737",
    		"totalSeats": 150
    	}
    }, {
    	"ID": 2,
    	"code": "ER45if",
    	"price": 345.99,
    	"departureDate": "2016/02/11",
    	"origin": "MUA",
    	"destination": "LAX",
    	"emptySeats": 52,
    	"plane": {
    		"type": "Boeing 777",
    		"totalSeats": 300
    	}
    }]
    ```
13. **\[Select metadata type (メタデータ型)\]**​ ダイアログで、3 つのドットのボタンをクリックして作成したばかりのファイルに移動し、選択します。
    
    ![JSON 型とユーザー定義型のオプションが表示されている、メタデータ型を選択するためのダイアログボックス](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-json-example2.png)
14. **\[Select (選択)\]**​ を選択して変更内容を保存します。入力および出力のデータ構造が DataWeave インターフェースに表示されます。
    
    ![入力構造と出力構造がある変換セットアップが表示されている DataWeave エディター](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-input-output.png)
15. 項目のマッピングを開始して変換を作成しましょう。
    
    - 入力セクションから出力セクションまでドラッグして、同じ名前の項目をマップします。
        
        - `ID`
        - `price`
        - `totalSeats`
            
            ドラッグアンドドロップすると、DataWeave コードが一番右側のペインで記述されます。
            
            ![\[ID\] や \[code (コード)\] などの項目が含まれる JSON 形式への変換データが表示されている DataWeave エディター](_images/mruntime-quickstart-same-name.png)
    - 残りのデータをマップします。
        
        - `toAirport`​ から ​`destination`
        - `takeOffDate`​ から ​`departureDate`
        - `fromAirport`​ から ​`origin`
        - `seatsAvailable`​ から ​`emptySeats`
        - `planeType`​ から ​`type`
        - `code1`​ と ​`code2`​ の両方を ​`code`​ にドラッグします。
            
            変換を作成するために項目をドラッグアンドドロップすると、DataWeave コードが生成されます。入力項目を誤った出力項目にドロップするなど、間違った場合、コードビューでエラーがマークされます。出力項目を右クリックし、​**\[Remove field mapping (項目マッピングを削除)\]**​ を選択してエラーを削除します。
16. サンプルデータを追加して、マッピング結果をプレビューしましょう。(不要であればこのステップはスキップできます)。コードビューで ​**\[Preview (プレビュー)\]**​ を選択し、​**\[Create required sample data to execute preview (プレビューを実行するために必要なサンプルデータを作成)\]**​ リンクをクリックします。
    
    ![\[ID\] や \[code (コード)\] などの項目のマッピングが表示されている DataWeave スクリプト](_images/mruntime-quickstart-sample-data1.png)
17. 入力パネルの ​**\[payload (ペイロード)\]**​ タブで、すべてのクエスチョンマークをデータに置き換えます。これらの値は \[Output (出力)\] パネルにも表示されます。Studio のメインメニューから ​**\[File (ファイル)\] > \[Save All (すべて保存)\]**​ を選択します。
18. 変換の定義が完了したら、テストしましょう。前にお勧めしたとおりに Mule アプリケーションを実行したままにしているとして、REST クライアントを開いて別の要求を API に送信します: `GET http://localhost:8081/flights`​。
    
    ![成功した GET 要求と応答の詳細](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-quickstart-transformed.png)
    
    データが以前のクエリのように \[Input (入力)\] ペインの構造に従うのではなく、\[Output (出力)\] パネルで記述されている構造になっていることに注意してください。

これで、Mule オブジェクトから JSON へ、1 つのデータ構造から別のデータ構造へのデータの変換に成功したため、DataWeave 言語でのスクリプト作成を開始し (​[「DataWeave 言語クイックスタート」](https://docs.mulesoft.com/dataweave/latest/dataweave-quickstart)​を参照)、他の​[コアコンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-components)​および他の​[コネクタおよびモジュール](https://docs.mulesoft.com/connectors/)​について調べる準備ができました。