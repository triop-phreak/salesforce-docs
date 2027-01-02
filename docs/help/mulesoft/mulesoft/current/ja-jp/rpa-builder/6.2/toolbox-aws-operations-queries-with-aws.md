---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 261e3c7ea2f44f83b7e8c4f9de807011de603ef5bd8e915de719aed29941ac8c
title: Queries with AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-aws-operations-queries-with-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-queries-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 901acc280cd1076d92d546f72492451ff02e8d5655ba93a6d304aaeaec399c01
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Queries with AWS

Queries with AWS アクションステップでは、自然言語のクエリを指定してドキュメントから特定のデータを抽出できます。これにより、応答に必要なデータが含まれるようになり、JSON 出力をさらに絞り込んで関連する値を取得する必要がなくなります。

たとえば、クレジットカードの報告書を処理する場合、次のようなクエリを指定できます。

- 「What is the customer name? (顧客名は?)」
- 「What is the credit card company name? (クレジットカード会社名は?)」
- 「What is the account number? (口座番号は?)」
- 「What is the payment due date? (支払期日は?)」

## [](#始める前に)始める前に

このアクションステップを使用する前に、関連付けられた AWS サービスで使用予定の言語がサポートされることを確認してください。

サポートされる言語についての詳細は、 [「Best Practices for Queries (クエリのベストプラクティス)」](https://docs.aws.amazon.com/textract/latest/dg/bestqueries.html)​を参照してください。

## [](#インバウンド変数)インバウンド変数

- **Alias tex (別名テキスト)**​
- **Query text (クエリテキスト)**​
- **Directory Path (ディレクトリパス)**​
- **File Name (ファイル名)**​
- **Password (パスワード)**
- **Read text from page (テキスト読み取り開始ページ)**​
- **Read text to page (テキスト読み取り終了ページ)**
- **AWS Credentials (AWS ログイン情報)**
    
    ウィザードで ​**\[Use custom settings (カスタム設定を使用)\]**​ が選択されている場合は次のようになります。
    
    - **Client Id (クライアント ID)**
    - **Client Secret (クライアントシークレット)**
    - **Session Token (セッショントークン)**
    - **Use Session Token (セッショントークンを使用)**
    - **Region Endpoint (リージョンエンドポイント)**
- **Json Path (JSON パス)**

## [](#アウトバウンド変数)アウトバウンド変数

- **Raw Json (未加工 JSON)**
    
    完全な AWS 応答
- **Normalized Json (正規化された JSON)**
    
    正規化された結果および定義された JSON パスに基づいて解析された結果
- **First answer (最初の回答)**​
    
    指定されたクエリに基づく最初の結果が含まれる文字列
- **All answers (すべての回答)**​
    
    特定のクエリに対する応答として受信したすべての結果が含まれる配列。
- **Answers count (回答数)**​
    
    指定されたクエリに対して一致する回答の数

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/queries-with-aws-wizard.png)

- **Authentication Settings (認証設定)**
    
    認証に使用する AWS ログイン情報
    
    - **Pin credentials (ログイン情報を固定)**
        
        既存の ​**Credentials for AWS**​ 設定を参照できます。
    - **Use custom settings (カスタム設定を使用)**
        
        このアクションステップの AWS ​**クライアント ID**​、​**クライアントシークレット**​、​**リージョンエンドポイント**​を指定できます。
    - **Session Token (セッショントークン)**
        
        **\[Use session token to authenticate (セッショントークンを使用して認証)\]**​ が選択されている場合に認証に使用するセッショントークン
- **Response settings (応答設定)**
    
    - **JsonPath Expression (JsonPath 式)**
        
        応答オブジェクトのプロパティへの JSON パス
- **File Settings (ファイル設定)**
    
    - **Directory path (ディレクトリパス)**
        
        ファイルがあるディレクトリへのパス
    - **File name (ファイル名)**
        
        分析するファイルの名前。サポートされるファイル種別は、PDF、JPEG、PNG です。
- **PDF 設定**
    
    選択したファイルが PDF の場合にのみ表示されます。
    
    - **PDF file is password protected (PDF ファイルをパスワードで保護)**
        
        選択した場合、​**\[Password to open PDF file (PDF ファイルを開くためのパスワード)\]**​ で指定したパスワードを使用してファイルを開きます。
    - **Read entire file (ファイル全体を読み取り)**
        
        ファイル全体を読み取るようにサービスに指示します。
    - **Read page range (ページ範囲を読み取り)**
        
        選択したページ範囲を読み取るようにサービスに指示します。
        
        - **From page (開始ページ)**
            
            サービスがファイルの読み取りを開始するページを指定します。
        - **To page (終了ページ)**
            
            サービスがファイルの読み取りを終了するページを指定します。
        - **Read to end of file (ファイルの末尾まで読み取る)**
            
            ファイルの末尾まで読み取りを継続するようにサービスに指示します。
- **Query Settings (クエリ設定)**​
    
    - **Query text (クエリテキスト)**
        
        ドキュメントからデータを抽出するクエリを指定します。
        
        この項目の最大長は 200 文字です。
    - **Alias tex (別名テキスト)**​
        
        特定しやすいように、クエリの別名を指定します。
        
        この項目の最大許容長は 200 文字です。
    - **The query results in…​ otherwise the action step results is…​ (クエリの結果は…​ それ以外の場合のアクションステップの結果は…​)**​
        
        結果に基づいてアクションステップの動作を指定します。
        
        最初のドロップダウンメニューでは、クエリの予測される結果 (​**\[a single answer (1 つの回答)\]**​、​**\[one or more results (1 つ以上の結果)\]**​、​**\[multiple results (複数の結果)\]**​) を選択できます。この選択内容がクエリ結果と一致した場合、アクションステップは正常に終了します。予測される結果が実際のクエリ結果と一致しなかった場合、アクションステップは、2 番目のドロップダウンメニューで設定した値に応じて、​**\[a warning (警告)\]**​ または ​**\[an error (エラー)\]**​ になります。
- **Analyze Query (クエリを分析)**​
    
    設定したクエリをテストして、ウィザードで結果を確認できます。

## [](#関連情報)関連情報

- [Amazon Textract: のクエリのベストプラクティス](https://docs.aws.amazon.com/en_us/textract/latest/dg/bestqueries.html)