---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58d8988b12fa97ffffdee5c605eb58a29320b60a1e1326aaa6542f1cc82ead0b
title: Credentials for AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-aws-operations-credentials-for-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-credentials-for-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b94de05801039636b163b5388373cfd8e9d2c2b4eb552d70fba486a61e12a4d4
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Credentials for AWS

Credentials for AWS アクションステップでは、AWS ログイン情報を 1 回セットアップすれば、そのログイン情報が必要な他の AWS で参照できます。

## [](#インバウンド変数)インバウンド変数

- **Client Id (クライアント ID)**
- **Client Secret (クライアントシークレット)**
- **Session Token (セッショントークン)**
- **Use Session Token (セッショントークンを使用)**
- **Region Endpoint (リージョンエンドポイント)**

## [](#アウトバウンド変数)アウトバウンド変数

- **AwsCredentials**

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/credentials-with-aws-wizard.png)

- **Client ID (クライアント ID)**
    
    AWS に対する認証に使用されるクライアント ID。
- **Client Secret (クライアントシークレット)**
    
    AWS に対する認証に使用されるクライアントシークレット。
- **Region Endpoint (リージョンエンドポイント)**
    
    接続する AWS リージョンエンドポイントコード (​`us-east-1`​ など)。
    
    使用可能な AWS リージョンエンドポイントのリストについては、 [「AWS サービスエンドポイント」](https://docs.aws.amazon.com/general/latest/gr/rande.html)​を参照してください。
- **Use session token to authenticate (セッショントークンを使用して認証)**
    
    セッショントークンを必要とする一時的なログイン情報を使用して AWS リソースに接続している場合、使用する AWS セッショントークンを指定するには、このオプションを選択します。
    
    - **Session Token (セッショントークン)**
        
        **\[Use session token to authenticate (セッショントークンを使用して認証)\]**​ が選択されている場合に認証に使用するセッショントークン。

## [](#関連情報)関連情報

- [AWS: 設定の基本](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-quickstart.html)
- [AWS: AWS リソースを使用した一時的な認証情報の使用](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html)