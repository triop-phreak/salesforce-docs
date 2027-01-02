---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2504705b619d44e96ae3bd82066233c385ccc108cd81c6b17d454b097624563
title: トークナイゼーションサービスの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/create-tokenization-service.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/create-tokenization-service
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a35e10aff46a69e3ee797b12b023c3560ba4b3d23fc59462038220f17bd9cac
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# トークナイゼーションサービスの作成

トークナイゼーションサービスでは、機密データ要素を対応する非機密データ要素に置き換えることができます。

## [](#前提条件)前提条件

トークナイゼーションサービスを設定し、使用するには、以下が必要です。

- Anypoint Platform アカウントの Anypoint Security - Edge エンタイトルメント。​**Management Center**​ に ​**\[Security (セキュリティ)\]**​ が表示されない場合、または Runtime Manager に ​**\[Tokenization Service (トークナイゼーションサービス)\]**​ タグが表示されない場合は、各自のアカウントでトークナイゼーションサービスが有効になるようにカスタマーサクセスマネージャーに依頼してください。  
    Runtime Manager に ​**\[トークナイゼーションサービス\]**​ タブが表示されない場合、各自のアカウントでトークナイゼーションサービスが有効になるようにカスタマーサクセスマネージャーに依頼してください。
- トークナイゼーションを管理する正しい権限。  
    [「トークナイゼーション権限の付与」](https://docs.mulesoft.com/jp/anypoint-security/grant-tokenization-permissions)​を参照してください。
- インバウンドトラフィックが設定された Runtime Fabric 1.1.153 以降。  
    [Runtime Fabric のドキュメント](https://docs.mulesoft.com/runtime-fabric/latest/)​を参照してください。  
    Runtime Fabric には、Anypoint Platform Platinum 以上のレベルのサブスクリプションが必要です。
- トークナイゼーションサービスによって作成されたトークナイゼーションテーブル暗号化キーを格納するシークレットグループ。
- 形式とデータのトークナイズ方法を記述するトークナイゼーション形式。  
    [「トークナイゼーション形式」](https://docs.mulesoft.com/jp/anypoint-security/tokenization-formats)​を参照してください。

## [](#トークナイゼーションサービスを作成する)トークナイゼーションサービスを作成する

1. **Runtime Manager → \[Tokenization Service (トークナイゼーションサービス)\]**​ ページに移動します。
2. **\[Create Tokenization Service (トークナイゼーションサービスを作成)\]**​ をクリックします。  
    完了した前提条件により、以下の選択を行うために必要な情報が提供されます。
3. トークナイゼーションサービスをデプロイする Runtime Fabric を選択します。
4. トークナイゼーション形式を選択します。  
    1 つ以上またはすべての形式を 1 つのトークナイゼーションサービスに割り当てることができます。
5. トークナイゼーションサービスレプリカに使用するコアの数を選択します。
    
    トークナイゼーションサービスは、Runtime Fabric のワーカーノードで実行されます。コアの最小数と最大数を選択できます。次のように定義されています。
    
    - 予約された vCPU
        
        アプリケーションで使用するために保証され、予約されている vCPU の数。
    - vCPU 制限
        
        アプリケーションで使用できる vCPU の最大数 (アプリケーションでバーストできるレベル)。これは、ワーカーノードで共有される CPU です。
6. トークナイゼーションサービスのログレベルを選択するか、デフォルト (​**ERROR**​) のままにします。
7. **\[Build and Deploy (構築およびデプロイ)\]**​ をクリックして、トークナイゼーションテーブルを作成します。  
    マッピングテーブルは、トークナイズおよびデトークナイズの中核で使用される多数のランダマイゼーションが含まれて事前構築されます。この事前構築テーブルは 1 対 1 のマッピングテーブルではなく、実際のデータの代わりにランダマイゼーションをスワップインおよびスワップアウトするための内部ステップで使用されます。

トークナイゼーションマッピングテーブルのビルドは 1 回限りのアクションで、トークナイゼーション形式のサイズによっては完了に時間がかかる場合があります。たとえば、サイズが 200 MB 未満の SSN 形式のみが含まれるテーブルは 2 分でビルドできますが、より大きな形式 (「可変英数字」など) を使用するテーブルでは、構築に最大 20 分かかります。

すべての形式が含まれるテーブルのサイズは約 2 GB になるため、大部分またはすべての形式を選択すると、テーブルのビルドに非常に長い時間がかかります。

## [](#関連情報)関連情報

- [Tokenization (トークナイゼーション)](https://docs.mulesoft.com/jp/anypoint-security/tokenization)
- [トークナイゼーション形式](https://docs.mulesoft.com/jp/anypoint-security/tokenization-formats)
- [トークナイゼーションサービスの設定](https://docs.mulesoft.com/jp/anypoint-security/tokenization-example)