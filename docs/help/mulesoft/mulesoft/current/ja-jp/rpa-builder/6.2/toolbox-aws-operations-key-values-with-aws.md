---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba248312c4e23c67cb2e9dcc01ef200715f7d2d440794d732b6754e00ee9b305
title: Key Values With AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-aws-operations-key-values-with-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-key-values-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 03e8cf0e9111204281a7831ec8c1d51ce63b5a239eaec3cb252f44f671b29035
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Key Values With AWS

Key values with AWS アクションステップでは、抽出されたキー-値ペアを返す AWS Textract サービスにローカルファイルを送信してフォームデータを抽出できます。

## [](#始める前に)始める前に

このアクションステップを使用する前に、関連付けられた AWS サービスで使用予定の言語がサポートされることを確認してください。

サポートされる言語のリストは、 [「Amazon Textract に関するベストプラクティス」](https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html)​を参照してください。

## [](#インバウンド変数)インバウンド変数

- **Directory Path (ディレクトリパス)**
- **File Name (ファイル名)**
- **Password (パスワード)**
- **Read text from page (テキスト読み取り開始ページ)**
- **Read text to page (テキスト読み取り終了ページ)**
- **AWS Credentials (AWS ログイン情報)**
    
    ウィザードで ​**\[Use custom setting (カスタム設定を使用)\]**​ がアクティブ化されている場合は次のようになります。
    
    - **Client Id (クライアント ID)**
    - **Client Secret (クライアントシークレット)**
    - **Session Token (セッショントークン)**
    - **Use Session Token (セッショントークンを使用)**
    - **Region Endpoint (リージョンエンドポイント)**
- **Json Path (JSON パス)**

## [](#アウトバウンド変数)アウトバウンド変数

- **Raw Text (未加工テキスト)**
    
    ドキュメントの抽出された未加工テキスト。
- **Normalized Json (正規化された JSON)**
    
    正規化された結果および定義された JSON パスに基づいて解析された結果。
- **Raw Json (未加工 JSON)**
    
    完全な AWS 応答。

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/key-values-with-aws-wizard.png)

- **Authentication Settings (認証設定)**
    
    認証に使用する AWS ログイン情報
    
    - **Pin credentials (ログイン情報を固定)**
        
        既存の ​**Credentials for AWS**​ 設定を参照する場合、このオプションを使用します。
    - **Use custom settings (カスタム設定を使用)**
        
        このアクションステップの AWS ​**クライアント ID**​、​**クライアントシークレット**​、​**リージョンエンドポイント**​を指定する場合、このオプションを使用します。
    - **Session Token (セッショントークン)**
        
        **\[Use session token to authenticate (セッショントークンを使用して認証)\]**​ が選択されている場合に認証に使用するセッショントークン。
- **Response settings (応答設定)**
    
    - **JsonPath Expression (JsonPath 式)**
        
        応答オブジェクトのプロパティへの JSON パス。
- **File Settings (ファイル設定)**
    
    - **Directory path (ディレクトリパス)**
        
        ファイルがあるディレクトリへのパス。
    - **File name (ファイル名)**
        
        分析するファイルの名前。サポートされるファイル種別は、PDF、JPEG、PNG です。
- **PDF 設定**
    
    これらの設定は、選択したファイルが PDF の場合に表示されます。
    
    - **PDF file is password protected (PDF ファイルをパスワードで保護)**
        
        選択したファイルをパスワードで保護するかどうかを指定します。選択した場合、​**\[Password to open PDF file (PDF ファイルを開くためのパスワード)\]**​ で、ファイルを開くためのパスワードを指定します。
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

## [](#関連情報)関連情報

- [Amazon Textract: フォームデータ (キーと値のペア)](https://docs.aws.amazon.com/textract/latest/dg/how-it-works-kvp.html)