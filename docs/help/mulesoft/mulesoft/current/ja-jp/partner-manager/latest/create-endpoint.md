---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 507f8c5a339e458fe7c1c3faaf4bb2b0a87d1f47d0632b8ee19e66e5fc76eb80
title: エンドポイントの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/create-endpoint.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 65714122a25d63bdabddb1799e316d7165c87a4e4a532c3fbd0a62e48c5f5926
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# エンドポイントの作成

新規エンドポイントは、​**\[Partners (パートナー)\]**​、​**<host>**​、またはサードパーティページから作成するか、メッセージフローウィザードを使用して作成できます。

## [](#partners-パートナー-ページからエンドポイントを作成する)\[Partners (パートナー)\] ページからエンドポイントを作成する

**\[Partners (パートナー)\]**​ ページを使用してパートナーまたはサードパーティ接続によって所有される新規の送信エンドポイントおよび受信エンドポイントを作成します。

1. サイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. エンドポイントを作成するパートナーまたはサードパーティ接続を選択します。
3. **\[Endpoints (エンドポイント)\]**​ セクションで ​**\[New (新規)\]**​ を選択します。
4. **\[New Endpoint (新規エンドポイント)\]**​ ウィンドウの ​**\[Usage (使用方法)\]**​ 項目で、​**\[Receive from partners (パートナーから受信)\]**​ または ​**\[Send to partners (パートナーに送信)\]**​ を選択します。
5. **\[Protocol (プロトコル)\]**​ 項目で、エンドポイントで使用するプロトコルを選択します。
6. エンドポイントの種別とプロトコルに従って、​[エンドポイントを設定します](#configure-endpoint)​。
7. **\[Save (保存)\]**​ をクリックします。

エンドポイントの所有権はエンドポイントを作成するパートナーまたはサードパーティ接続に基づいて自動的に割り当てられます。

## [](#host-ホスト-ページからエンドポイントを作成する)\[Host (ホスト)\] ページからエンドポイントを作成する

**<host>**​ ページを使用してホストによって所有される新規の送信エンドポイントおよび受信エンドポイントを作成します。

1. サイドバーでホストを選択します。
2. **\[Endpoints (エンドポイント)\]**​ セクションで ​**\[New (新規)\]**​ を選択します。
3. **\[New Endpoint (新規エンドポイント)\]**​ ウィンドウの ​**\[Usage (使用方法)\]**​ 項目で、エンドポイント種別を選択します。
4. **\[Protocol (プロトコル)\]**​ 項目で、エンドポイントで使用するプロトコルを選択します。
5. エンドポイントの種別とプロトコルに従って、​[エンドポイントを設定します](#configure-endpoint)​。
6. **\[Save (保存)\]**​ をクリックします。

## [](#メッセージフローウィザードを使用したエンドポイントの作成)メッセージフローウィザードを使用したエンドポイントの作成

メッセージフローウィザードを使用してホスト、パートナー、またはサードパーティ接続によって所有される送信エンドポイントおよび受信エンドポイントを作成できます。

メッセージフローウィザードを使用した新規エンドポイントの作成については、​[「インバウンドメッセージフローの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-inbound-message-flow)​および​[「アウトバウンドメッセージフローの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-outbound-message-flow)​を参照してください。

## [](#configure-endpoint)プロトコル固有のエンドポイント設定

エンドポイントの設定の値は、エンドポイント種別およびプロトコルに応じて異なります。

- [AS2 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-receive)
- [AS2 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-send)
- [FTP 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive)
- [FTP 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-send)
- [HTTP および HTTPS 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-https-receive)
- [HTTP および HTTPS 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-https-send)
- [SFTP 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target)
- [SFTP 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-send)

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [受信エンドポイントのデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploying-receive-endpoints)
- [エンドポイントの変更](https://docs.mulesoft.com/jp/partner-manager/latest/modify-endpoints)
- [エンドポイントの削除](https://docs.mulesoft.com/jp/partner-manager/latest/delete-endpoints)