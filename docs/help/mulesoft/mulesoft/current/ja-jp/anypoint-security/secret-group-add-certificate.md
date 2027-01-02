---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: afcc284d4daccb7eee08d6b18f0baf891ab8dc2306e9073846d8a3f887b86931
title: 証明書の追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/secret-group-add-certificate.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/secret-group-add-certificate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6de8c81aba0c20841999d8aff223ac891fde51f2b781cc6b55842c1b1fd622ae
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# 証明書の追加

Privacy-Enhanced Mail (PEM) 証明書をシークレットグループに追加し、Base64 でエンコードされた DER 証明書を使用します。 この証明書は、「リーフ」 (エンドエンティティ) 証明書です。

1. \[Secret Groups (シークレットグループ)\] リストビューで、証明書を追加する必要があるシークレットグループを選択し、​**\[Edit (編集)\]**​ をクリックします。
2. 左側のメニューで ​**\[Certificate (証明書)\]**​ を選択し、​**\[Add Certificate (証明書を追加)\]**​ をクリックします。
3. **\[Add Certificate (証明書を追加)\]**​ 画面で、次の項目に入力します。
    
    - **Name (名前)**  
        証明書の名前を入力します。
    - **型**  
        ドロップダウンメニューから ​\*\[PEM\] \*​を選択します。
    - **Certificate File (証明書ファイル)**  
        **\[Choose File (ファイルを選択)\]**​ をクリックし、アップロードする証明書ファイルを選択します。
    - **Override Expiration Date (有効期限を上書き)**  
        証明書の現在の有効期限を上書きする場合は、新しい有効期限を選択します。
4. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

- [シークレットグループの作成](https://docs.mulesoft.com/jp/anypoint-security/asm-secret-group-creation-task)
- [TLS コンテキストを追加する](https://docs.mulesoft.com/jp/anypoint-security/secret-group-add-tls-context)