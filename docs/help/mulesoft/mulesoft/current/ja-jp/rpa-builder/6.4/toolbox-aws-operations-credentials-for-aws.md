---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7acf35fd0097f541ea288f4988c828fab0b3fb0c0b41fe9133422ba13463e98
title: Credentials for AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-aws-operations-credentials-for-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-aws-operations-credentials-for-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5e1eebb7782d32454f8e94e3a2f82625b215f263d57a98704d8f8010eeb294e9
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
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

![50%](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/credentials-with-aws-wizard.png)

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