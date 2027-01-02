---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e34c2628e33ae4cfaace0ecc490a384bb0aeca418dda7451a2c67108d257b29c
title: 期限切れ間近の証明書の更新
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/updating-expiring-certificates.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/updating-expiring-certificates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2f9200da6b30abeb4d1105c870269c7270333ca681096592b4a7b50952a03a31
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# 期限切れ間近の証明書の更新

接続アプリケーションにより、Anypoint Platform と Salesforce 組織間の双方向接続が可能になります。接続アプリケーションが適切に機能するには、デジタル証明書が必要です。これらの証明書には期限があり、期限切れになる可能性があります。

## [](#証明書の生成方法)証明書の生成方法

接続プロセス中に、API Experience Hub は 1 年で期限切れになる自己署名証明書を生成します。

これらの自己署名証明書の 1 つで、Anypoint Platform 組織と Salesforce 組織がリンクされます。証明書と非公開キーは、Anypoint Security のシークレットマネージャーに保存されます。この証明書が期限切れになると、Salesforce インスタンスの管理者に通知は送信されません。ただし、Anypoint Platform と Salesforce 間の最初の接続は引き続き動作します。次回管理者が API Experience Hub にログインすると、接続エラーを示すエラーメッセージが表示され、管理者は再接続できます。管理者が API Experience Hub に再度ログインすると、有効期限が 1 年間の新しい証明書が自動的に生成されます。

API Experience Hub は Salesforce メタデータ API を使用して、接続プロセス中に Anypoint 証明書を生成します。接続アプリケーションはこの証明書を使用して、Anypoint からメタデータコンテンツにアクセスします。この証明書も 1 年間有効です。Salesforce インスタンスの管理者は、証明書が期限切れになる 30 日前にメールを受け取ります。指定ログイン情報は Anypoint 証明書を使用するため、証明書を削除することはできません。

## [](#始める前に)始める前に

始める前に、API Experience Hub 管理者権限があることを確認してください。

## [](#salesforce-id-データ証明書を更新する)Salesforce ID データ証明書を更新する

新しい Anypoint 証明書を生成する手順は、次のとおりです。

1. Salesforce に移動し、​**\[設定\]**​ > ​**\[セキュリティ\]**​ > ​**\[証明書と鍵の管理\]**​ をクリックします。
2. リスト内で ​**\[Anypoint\]**​ を見つけて ​**\[編集\]**​ をクリックうします。
3. 新しい名前 (例: **Anypoint to expire**​ (期限切れになる Anypoint)) を入力します。
    
    ![証明書の名前を変更する例](/mulesoft/current/ja-jp/api-experience-hub/_images/aeh-rename-cert.png)
4. **\[保存\]**​ をクリックします。
5. API Experience Hub にログインして診断チェックをトリガーし、新しい証明書を作成します。
6. 名前を変更した証明書 (例: **Anypoint to expire**​ (期限切れになる Anypoint)) を削除します。
    
    1. Salesforce に移動し、​**\[設定\]**​ > ​**\[セキュリティ\]**​ > ​**\[証明書と鍵の管理\]**​ をクリックします。
    2. リスト内で名前を変更した証明書を見つけて、​**\[削除\]**​ をクリックします。

## [](#関連情報)関連情報

- [Salesforce への接続](https://docs.mulesoft.com/jp/api-experience-hub/connecting-to-salesforce)
- [指定ログイン情報](https://help.salesforce.com/s/articleView?id=sf.named_credentials_about.htm&type=5)