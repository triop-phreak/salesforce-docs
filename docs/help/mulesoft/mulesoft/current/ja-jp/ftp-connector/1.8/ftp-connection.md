---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a77fc1dee2da9c0558f6035e9df9ac2f1f8ce7409bc56219028c815e47923d1
title: FTP サーバーへの接続の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.8/ftp-connection.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-connection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c180febfa731e17b82a8b2fbb38deebee1e815ada0238354acc506c27401cc7
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.8"
latest: false
---
# FTP サーバーへの接続の例

FTP サーバーに接続するようにグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスでコネクタの名前を選択します。
2. Studio キャンバスで操作を選択します。
3. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
4. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
5. **\[Working Directory (作業ディレクトリ)\]**​ を ​`${workingDir}`​ に設定します。  
    これは、このコネクタで使用するすべての相対パスのルートです。値のデフォルトはリモートサーバーです。
6. **\[Host (ホスト)\]**​ 設定して、SFTP サーバーホスト (​`localhost`​ や ​`192.168.0.1`​ など) を指定します。
7. **\[Port (ポート)\]**​ を ​`${sftpPort}`​ に設定します。
8. **\[Username (ユーザー名)\]**​ を ​`anonymous`​、​**\[Password (パスワード)\]**​ を ​`password`​ に設定します。
9. **\[Advanced (詳細)\]**​ タブで、必要に応じてタイムアウト設定と再接続戦略を指定します。
10. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
11. **\[OK\]**​ をクリックします。

![FTP Connector の \[Global Element Configuration (グローバル要素設定)\]](_images/ftp-global-configuration.png)

Studio キャンバスの ​**\[Configuration XML (設定 XML)\]**​ タブでは、設定 ​`ftp:config`​ は次のように記述されます。

```xml
<ftp:config name="FTP_Config" doc:name="FTP Config" doc:id="" >
  <ftp:connection workingDir="${workingDir}" host="localhost"
    port="${ftpPort}" username="anonymous" password="password" />
</ftp:config>
```

## [](#関連情報)関連情報

- [FTP Connector の例](https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)