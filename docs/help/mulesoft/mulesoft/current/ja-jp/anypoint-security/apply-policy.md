---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd21a778d097198f02096abf3e4bd596a75ee4cc431157ded63984e019655db1
title: Runtime Fabric へのセキュリティポリシーのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/apply-policy.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/apply-policy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bfa5dbec4c8c040a85ffa63f28000334f4559d629ee82aedc336fed3ea94fb99
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# Runtime Fabric へのセキュリティポリシーのデプロイ

## [](#前提条件)前提条件

ポリシーをデプロイするには、次の要件を満たす必要があります。

- **「Manage Runtime Fabrics (Runtime Fabrics の管理)」**​権限がユーザーに割り当てられている。
- アカウントに次のエンタイトルメントがある。
    
    - **Runtime Fabric**​
    - **Security Edge ポリシー**​
    - **API Manager**​
    - **Analytics**

## [](#ポリシーをデプロイする)ポリシーをデプロイする

1. **\[Runtime Manager\]**​ に移動し、左のナビゲーションバーで ​**\[Runtime Fabric\]**​ をクリックします。
2. Edge ポリシーを有効にする Runtime Fabric を選択します。
3. **\[Inbound Traffic (インバウンドトラフィック)\]**​ タブをクリックし、​**\[Security Policies (セキュリティポリシー)\]**​ に移動します。
4. デプロイする各ポリシーで、ドロップダウンリストからポリシーの名前を選択し、​**\[Deploy (デプロイ)\]**​ をクリックします。  
    ポリシーが Runtime Fabric にデプロイされます。

## [](#関連情報)関連情報

- [ポリシー](https://docs.mulesoft.com/jp/anypoint-security/index-policies)
- [ACL ポリシー](https://docs.mulesoft.com/jp/anypoint-security/acl-policy)
- [DoS ポリシー](https://docs.mulesoft.com/jp/anypoint-security/dos-policy)
- [CAP ポリシー](https://docs.mulesoft.com/jp/anypoint-security/cap-policy)
- [WAF ポリシー](https://docs.mulesoft.com/jp/anypoint-security/waf-policy)