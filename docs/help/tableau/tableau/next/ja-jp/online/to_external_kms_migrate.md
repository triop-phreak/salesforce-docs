---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b4b741a1eb2cfff872a447cc799ade91708d5ad1082beb524a2373c2cacf357
title: カスタマー管理の暗号化キーから外部 KMS への移行
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b3dc289f994796741bb88711567854bdca61bf4d9bfd76b27b559285507b5ee
description: "注: カスタマー管理の暗号化キーから外部キー管理サービス (KMS) への切り替えは永続的な変更であるため、元に戻すことはできません。外部 KMS の使用の詳細については、「キー管理に外部 KMS を使用する」を参照してください。"
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# カスタマー管理の暗号化キーから外部 KMS への移行

> [!WARNING]
> 
> **注:** カスタマー管理の暗号化キーから外部キー管理サービス (KMS) への切り替えは永続的な変更であるため、元に戻すことはできません。外部 KMS の使用の詳細については、「[キー管理に外部 KMS を使用する](https://help.tableau.com/v0.0/online/ja-jp/to_external_kms.htm)」を参照してください。

カスタマー管理の暗号化キー (Salesforce の KMS を使用) から外部 KMS への移行は簡単に行うことができますが、永続的な変更であるため、元に戻すことはできません。変更後は、Salesforce の KMS ではなく外部 KMS でキーを管理します。カスタマー管理の暗号化キーから外部 KMS に移行する前に、外部 KMS で基本的なキー機能を実行する方法を理解していることを確認してください。

移行後、外部 KMS から派生したキーによって新しい抽出が書き込まれます。Salesforce KMS キーは、抽出が外部 KMS ベースのキーを使用して更新されるまで、暗号化された抽出を読み取り続けます。

カスタマー管理の暗号化キーと Salesforce KMS の詳細については、「[カスタマー管理の暗号化キー](https://help.tableau.com/v0.0/online/ja-jp/to_customer_managed_encryption_keys.htm)」を参照してください。

カスタマー管理の暗号化キーから外部 KMS に移行するには、次の手順を実行します。

1. Tableau Cloud サイトにログインします。
2. 左側のナビゲーション ペインで、\[設定\] を選択します。
3. \[セキュリティ\] タブを選択します。
4. \[抽出の暗号化\] セクションで、選択内容を \[Salesforce KMS の使用\] から \[外部 KMS の使用\] に変更します。
5. 警告を読み、\[外部 KMS への切り替え\] を選択します。