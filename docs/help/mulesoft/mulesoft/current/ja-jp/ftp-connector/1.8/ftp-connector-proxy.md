---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6511038b434db3bd8d62cc0e1e564271f89051392898dfbc020e7f71944be70
title: FTP Connector のプロキシの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.8/ftp-connector-proxy.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad077b8fe39c83df1b4f3685264b4058b64ae1ae86984165ecaafd61c80783b3
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.8"
latest: false
---
# FTP Connector のプロキシの設定

FTP 用 Anypoint Connector (FTP Connector) を使用すると、HTTP または HTTPS トンネルプロキシを設定できます。次の例は、​**\[Proxy (プロキシ)\]**​ 項目を設定する方法を示しています。

1. Studio で、キャンバスから \[FTP Connector\] 操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
4. **\[Proxy (プロキシ)\]**​ を ​**\[Https tunnel proxy (Https トンネルプロキシ)\]**​ に設定します。
5. **\[TLS Configuration (TLS 設定)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
6. **\[Trust Store Configuration (トラストストア設定)\]**​ で ​**\[Insecure (安全ではない)\]**​ を選択します。
7. 次の項目を設定します。
    
    - **Proxy host (プロキシホスト)**​: `localhost`
    - **Proxy port (プロキシポート)**​: `3129`
    - **Proxy username (プロキシユーザー名)**​: `userprox`
    - **Proxy host (プロキシホスト)**​: `passprox`

1. **\[OK\]**​ をクリックします。

![「Proxy (プロキシ)」 項目が 「HTTPS tunnel proxy (HTTPS トンネルプロキシ)」 に設定されている FTP Connector の 「Global Element Configuration (グローバル要素設定)」 ウィンドウ](/mulesoft/current/ja-jp/ftp-connector/1.8/_images/ftp-proxy-configuration.png)

**\[Configuration XML (設定 XML)\]**​ タブでは、​`ftp:https-tunnel-proxy`​ の設定は次のように記述されます。

```xml
<ftp:config name="FTP_Config" >
		<ftp:connection host="ftp" username="user123" password="pass123" >
			<ftp:proxy >
				<ftp:https-tunnel-proxy host="localhost" port="3129" username="userprox" password="passprox" >
					<tls:context >
						<tls:trust-store insecure="true" />
					</tls:context>
				</ftp:https-tunnel-proxy>
			</ftp:proxy>
		</ftp:connection>
	</ftp:config>
```

## [](#関連情報)関連情報

- [FTP Connector の例](https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)