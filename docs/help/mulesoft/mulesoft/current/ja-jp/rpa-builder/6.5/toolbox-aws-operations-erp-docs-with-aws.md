---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a5197a5df3c218b44eecc185f64d416d1aacdb8397dd55a9f1fee16cdd203c2d
title: ERP Docs with AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-aws-operations-erp-docs-with-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-aws-operations-erp-docs-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d989f46aab38b4707b42378ce5cf67ae1f5e0bc0927e1e0025cc912d279c7569
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# ERP Docs with AWS

ERP Docs with AWS では、Amazon Textract を使用して、請求書や領収書を分析し、関連データを抽出できます。

このアクションステップでは、ドキュメントを同期方式で処理し (Amazon はドキュメントを保存しません)、PDF ファイルを PNG 画像に自動的に変換します。変換の忠実度はプロパティグリッドで調整できます。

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

![50%](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/erp-docs-with-aws-wizard.png)

- **Authentication Settings (認証設定)**
    
    認証に使用する AWS ログイン情報
    
    - **Pin credentials (ログイン情報を固定)**​
        
        既存の ​**Credentials for AWS**​ 設定を参照する場合、このオプションを使用します。
    - **Use custom settings (カスタム設定を使用)**​
        
        このアクションステップの AWS ​**クライアント ID**​、​**クライアントシークレット**​、​**リージョンエンドポイント**​、​**セッショントークン**​を手動で指定する場合、このオプションを使用します。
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
    
    - **Automatically detect the best quality for conversion (変換に最適な品質を自動的に検出)**​
        
        手動で画質を調整する場合は、このオプションを無効にします。
    - **Image Quality (画質)**​:
        
        PDF から作成される画像の品質を指定します。値の範囲は ​`10`​ (最低品質) から ​`100`​ (最高品質) です。
        
        このプロパティはウィザードでは使用できません。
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

- [Credentials for AWS](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-aws-operations-credentials-for-aws)
- [Amazon Textract: 請求書と領収書の分析](https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html)
- [JSONPath 式のビルド](https://docs.mulesoft.com/jp/rpa-builder/6.5/building-jsonpath-expressions)