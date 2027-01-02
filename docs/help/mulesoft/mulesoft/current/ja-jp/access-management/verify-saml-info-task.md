---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9209c1e17bfcfaa7b0e040fbbbe126495b5af0800aa4f2d818f670669072abff
title: SAML 情報の確認方法
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/verify-saml-info-task.md
canonical_url: https://docs.mulesoft.com/jp/access-management/verify-saml-info-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 182d6d21a86b370fd47db042d3ade67345326115daa2108eda0d1e3cfa1c62c5
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# SAML 情報の確認方法

SAML 情報の検証中に情報を変更する必要があると判断した場合は、MuleSoft サポートポータルにログインして要求を送信します。

1. Anypoint Platform で、\[Access Management (アクセス管理)\] > \[External Identity (外部 ID)\] をクリックします。
2. \[Identity Management (ID 管理)\] から、\[SAML 2.0\] を選択できます。
    
    SAML 2.0 設定が表示されます。
3. group\_attribute 値が正しい属性名に設定されていることを確認します。
    
    次の SAML アサーションの例では、group\_attribute は「memberOf」です。
    
    ```xml
    <saml:Attribute NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" Name="memberOf">
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=jira-users,ou=groups,dc=muleforge,dc=org</saml:AttributeValue>
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=confluence-users,ou=groups,dc=muleforge,dc=org</saml:AttributeValue>
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=mule-community,ou=groups,dc=muleforge,dc=org</saml:AttributeValue>
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=SR-User,ou=Groups,dc=muleforge,dc=org</saml:AttributeValue>
    </saml:Attribute>
    ```

## [](#関連情報)関連情報

[MuleSoft サポートポータル](https://www.mulesoft.com/support-login)