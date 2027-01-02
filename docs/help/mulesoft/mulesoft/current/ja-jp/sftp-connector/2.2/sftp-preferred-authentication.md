---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7bd650568fbfbe93513253f60adf333f18c586080a285e25db1e17b7a2703c88
title: 優先する認証を設定する
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/2.2/sftp-preferred-authentication.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/2.2/sftp-preferred-authentication
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 71f1a98aab05706d281def6b59ff2f4aa4140fb64129ff2538cb15a5650507d7
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.2"
latest: false
---
# 優先する認証を設定する

SFTP 用 Anypoint Connector (SFTP Connector) を使用すると、コネクタの SFTP グローバル設定要素で優先する認証方法を設定できます。次の例は、Anypoint Studio でさまざまな認証方法を設定する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. \[Choose Global Type (グローバル種別の選択)\] ウィンドウで、検索バーに「​`sftp`​」と入力します。
3. **\[SFTP Config (SFTP 設定)\]**​ を選択します。
4. **\[OK\]**​ をクリックします。
5. **\[Preferred authentication methods (優先する認証方法)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
6. プラス記号をクリックして、いずれかの有効な認証方法 (​`GSSAPI_WITH_MIC`​、​`KEYBOARD_INTERACTIVE`​、​`PUBLIC_KEY`​、​`PASSWORD`​) を追加します。
7. **\[Value (値)\]**​ を ​`GSSAPI_WITH_MIC`​ に設定します。
8. 残りの接続項目を入力します。
9. **\[Test Connection…​ (接続をテスト…​)\]**​ をクリックします。
10. **\[OK\]**​ をクリックします。

![優先する認証項目が GSSAPI\_WITH\_MIC SFTP に設定されている SFTP 設定](/mulesoft/current/ja-jp/sftp-connector/2.2/_images/sftp-preferred-authentication.png)

**設定 XML**​ エディターウィンドウでは、設定は次のように記述されます。

```xml
<sftp:config name="SFTP_Config" doc:name="SFTP Config" >
		<sftp:connection host="localhost" >
			<sftp:preferred-authentication-methods >
				<sftp:preferred-authentication-method value="GSSAPI_WITH_MIC" />
			</sftp:preferred-authentication-methods>
		</sftp:connection>
	</sftp:config>
```

## [](#関連情報)関連情報

- [SFTP Connector の例](https://docs.mulesoft.com/jp/sftp-connector/2.2/sftp-examples)