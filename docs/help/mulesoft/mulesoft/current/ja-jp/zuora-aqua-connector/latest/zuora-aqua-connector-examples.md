---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7bc977bd2dbd578a1d15b7b3db013ad2ffb8db8c289057d333bef39a2a250ab8
title: Zuora AQuA の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-aqua-connector/latest/zuora-aqua-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/zuora-aqua-connector/latest/zuora-aqua-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b1917d843e01a5beeaf724e3e7d7ae2dceb7db672f93994d8576a8e0a3277146
description: MuleSoft Documentation Site
products:
  - Zuora AQuA Connector
release: "1.0"
latest: true
---
# Zuora AQuA の例

## [](#例-アカウントの詳細の取得)例: アカウントの詳細の取得

この例では、指定されたアカウント ID のアカウント詳細を取得して JSON 形式で返します。

## [](#studio-のフロー)Studio のフロー

- HTTP ​**Listener**​  
    HTTP 要求からデータを受け入れます。
- **Get last job completed**​  
    Anypoint Connector for Zuora AQuA は Zuora と接続し、クエリを実行して指定されたアカウント ID のアカウント詳細を取得します。​**Get last job completed**​ 操作を追加して、最後に完了したジョブの詳細を返します。
- **Transform Message**​  
    **Get last job completed**​ 操作の結果を JSON 形式で出力します。
    
    ![Listener、Get last job completed、Transform Message を含む Studio フロー](/mulesoft/current/ja-jp/zuora-aqua-connector/latest/_images/zuora-aqua-studio-use-case.png)

## [](#xml-フロー)XML フロー

次の XML コードを Anypoint Studio に貼り付けて、フローの例を試してください。

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
	  xmlns:http="http://www.mulesoft.org/schema/mule/http"
	  xmlns:mule-zuora-aqua-connector="http://www.mulesoft.org/schema/mule/mule-zuora-aqua-connector" xmlns="http://www.mulesoft.org/schema/mule/core"
	  xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="
http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/mule-zuora-aqua-connector http://www.mulesoft.org/schema/mule/mule-zuora-aqua-connector/current/mule-mule-zuora-aqua-connector.xsd">

	<mule-zuora-aqua-connector:config name="Zuora_Connector_Config" doc:name="Zuora Connector Config" doc:id="47cc7910-f0dd-418e-87b0-a3e2e32469f3" >
		<mule-zuora-aqua-connector:basic-connection username="${config.username}" password="${config.password}" baseUri="${config.baseUri}"/>
	</mule-zuora-aqua-connector:config>

	<http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" doc:id="2b371bd6-fa5e-4980-bdf4-e3edd7127d51">
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>

	<configuration-properties doc:name="Configuration properties" doc:id="369942a7-1ad3-495d-b926-0efd29f3dfcc" file="application.properties" />

	<flow name="aqua-api-get-last-completed-job-demo-flow" doc:id="7396ef55-2a5b-44c9-9b5d-7adc7360cba6" >
		<http:listener doc:name="Listener" doc:id="54613a79-d327-41e8-bb3c-75f6f59acae4" config-ref="HTTP_Listener_config" path="/get-last-completed-job"/>
		<mule-zuora-aqua-connector:get-v1-batch-query-jobs-partner-project-by-partner-project doc:name="Get last job completed" doc:id="40c9467e-4b06-4781-b9e7-dcf34837d8f7" project="#[payload.project]" config-ref="Zuora_Connector_Config" partner="#[payload.partner]"/>
		<ee:transform doc:name="Transform Message" doc:id="5a72b67b-9a1c-4f4e-897c-07fa42a698ef" >
			<ee:message >
				<ee:set-payload ><![CDATA[%dw 2.0
output application/json
---
{
}]]></ee:set-payload>
			</ee:message>
		</ee:transform>
	</flow>
</mule>
```

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [知識ベース記事](https://support.mulesoft.com/s/knowledge)