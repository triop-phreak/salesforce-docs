---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8649ca1f7cd464aa178a875a1aa16fb56962c14aa1d728396a82aa13cc344554
title: FTPS Connector のプロキシの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftps-connector/1.7/ftps-connector-proxy.md
canonical_url: https://docs.mulesoft.com/jp/ftps-connector/1.7/ftps-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 729e931932194239fcb046e11e74057ad3e23830c7d7a3e0c8bf338ff006087b
description: MuleSoft Documentation Site
products:
  - FTPS Connector
release: "1.7"
latest: false
---
# FTPS Connector のプロキシの設定

FTPS 用 Anypoint Connector (FTPS Connector) を使用すると、HTTP または HTTPS トンネルプロキシを設定できます。次の例は、​**\[Proxy (プロキシ)\]**​ 項目を設定する方法を示しています。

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

![「Proxy (プロキシ)」 項目が 「HTTPS tunnel proxy (HTTPS トンネルプロキシ)」 に設定されている FTPS Connector の 「Global Element Configuration (グローバル要素設定)」 ウィンドウ](/mulesoft/current/ja-jp/ftps-connector/1.7/_images/ftps-proxy-configuration.png)

**\[Configuration XML (設定 XML)\]**​ タブでは、​`ftp:https-tunnel-proxy`​ の設定は次のように記述されます。

```xml
<ftps:config name="FTPS_Config">
		<ftps:connection >
			<ftps:proxy >
				<ftps:https-tunnel-proxy host="localhost" port="3129" username="proxuserftps" password="passproxftps" >
					<tls:context >
						<tls:trust-store insecure="true" />
					</tls:context>
				</ftps:https-tunnel-proxy>
			</ftps:proxy>
		</ftps:connection>
	</ftps:config>
```

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)