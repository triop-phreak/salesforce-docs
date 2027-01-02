---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f18979d4e4985f9a581b17764d26310de0400c6a0ddf154a5ad968b0838e343
title: NetSuite Restlet Connector のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/netsuite-restlet-connector/latest/netsuite-restlet-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/netsuite-restlet-connector/latest/netsuite-restlet-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b267e00013749b6a3005b74ddd2a68a5945e1de38d80b8081a8a1adf8fbe092a
description: MuleSoft Documentation Site
products:
  - NetSuite Restlet Connector
release: "1.0"
latest: true
---
# NetSuite Restlet Connector のトラブルシューティング

NetSuite Restlet 用 Anypoint Connector (NetSuite Restlet Connector) を使用する場合、次の問題が発生することがあります。

- [アプリケーション起動中に接続テストが失敗する。](#connectivity-test-failure)
- [メタデータを取得するときにコネクタが権限エラーを返す。](#permissions-error)

## [](#connectivity-test-failure)アプリケーション起動中の接続テストの失敗

アプリケーションの起動中に接続テストが失敗し、スタック追跡に次のステートメントが表示された場合、コネクタの再接続戦略を設定します。

```xml
Caused by: java.lang.InterruptedException
	at java.util.concurrent.locks.AbstractQueuedSynchronizer.doAcquireSharedInterruptibly(AbstractQueuedSynchronizer.java:998) ~[?:1.8.0_221]
```

Anypoint Studio (Studio) でコネクタの再接続戦略を設定するには、コネクタプロパティウィンドウの ​**\[Configure XML (XML を設定)\]**​ タブで次の行を追加します。

```xml
<reconnection failsDeployment="true">
	<reconnect count="2" frequency="5" />
</reconnection>
```

たとえば、再接続戦略を追加した後、コネクタの設定 XML は次のようになります。

```xml
<netsuite-restlet:rest-config name="NetSuite_Config" doc:name="NetSuite Config" doc:id="8a4f73c2-e5e1-4f5d-8978-980069828ff0" >
	<netsuite-restlet:restlet-login-connection email="${netsuite.email}" password="${netsuite.password}" account="${netsuite.account}" roleId="${netsuite.roleId}" applicationId="${netsuite.applicationId}" readTimeout="60000" connectionTimeout="60000">
		<reconnection failsDeployment="true">
			<reconnect count="2" frequency="5" />
		</reconnection>
	</netsuite-restlet:restlet-login-connection>
```

Studio で、コネクタプロパティウィンドウの ​**\[Advanced (詳細)\]**​ タブを使用して再接続戦略を設定することもできます。これを行うには、次の項目を入力します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Standard</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Frequency (ms) (頻度 (ms))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>5</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Attempts (再接続試行数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>2</code></p></td>
</tr>
</tbody>
</table>

## [](#permissions-error)メタデータ取得時の権限エラー

メタデータの取得時に権限エラーを受信しないようにするには、接続設定で使用するロールに対して NetSuite の ​`Control SuiteScript and Workflow Triggers in Web Services Request`​ オプションを有効にします。

## [](#search-entities)特定の種別のオブジェクトを検索できない

NetSuite の SuiteTalk API には、販売注文オブジェクトなど、特定の種別のオブジェクトを検索できないという制限があります。この制限のために、NetSuite Connector ​`Search`​ 操作を使用してこれらのオブジェクトを見つけることができません。

販売注文などのサポートされないオブジェクトの検索を実行するには、次の操作を実行できます。

- SuiteScript を開発し、RESTlet としてデプロイして、コネクタからコールする。

## [](#call-restlet-get-操作の空のペイロード)Call RESTlet (GET) 操作の空のペイロード

**Call RESTlet (GET)**​ 操作は GET 操作ですが、​**\[Data (データ)\]**​ 項目のペイロードを指定する必要があります。指定しない場合、コネクタはエラーをスローします。このエラーを回避するには、​`{}`​ などの空のペイロードを指定できます。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)