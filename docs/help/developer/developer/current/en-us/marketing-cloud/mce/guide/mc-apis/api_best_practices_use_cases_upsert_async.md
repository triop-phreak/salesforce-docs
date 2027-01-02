---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22ef6a8735a02f8f2be2c48a72d411997761c1ec003cb9650dc028e5b0369092
title: Upsert Large Volumes of Data Asynchronously
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/api_best_practices_use_cases_upsert_async.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/api_best_practices_use_cases_upsert_async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19ae810d3dbea70232cfefcff029337097f9d39b51f7f64e0c06c3fc1f27735e
products:
  - Marketing Cloud Engagement
---
# Upsert Large Volumes of Data Asynchronously

If you plan to perform large upsert operations on data extensions, we recommend that you use batched, asynchronous requests in SOAP API. A batch request contains multiple rows of data in a single request. In a batch request, all of the rows in the API call are processed, even if some rows result in errors.

## Optimize HTTP Postbacks

Configure the API call so that it only sends an HTTP postback when an error occurs. To improve efficiency, configure postbacks to omit error details and the object details from the original request. These settings create an optimal payload size for postbacks. Optimizing the payload size ensures that your servers don’t become overloaded with postback data. The API server doesn’t retry postbacks that fail, so optimizing the size of postbacks reduces the chances of missing an error notification.

To optimize HTTP postbacks, use these settings in the `AsyncResponse` object in the `Options` object.

- Set the value of the `ResponseType` property to `HTTPPost`. This setting ensures that when the system finishes processing the request, it notifies the client by sending an HTTP POST call to it.
- Set the value of the `ResponseAddress` property to your postback URL.
- Set the value of the `RespondWhen` property to `OnError`. This setting tells the system to only send a postback if an error occurs.
- Set the value of the `IncludeResults` property to `false`. This setting prevents the inclusion of the objects from the request, which significantly reduces the size of the notification.

This SOAP envelope shows an example of a `CreateRequest` call that’s configured to optimize the size and frequency of HTTP postbacks.

```xml
<s:Envelope
	xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"
	xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
	<s:Header>
		<o:Security s:mustUnderstand="1"
			xmlns:o="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
			<o:UsernameToken u:Id="uuid-b5ce3a8f-273d-4f2f-a5c2-b2e2fc5981cc-1">
				<o:Username>SOAP_USERNAME</o:Username>
				<o:Password>SOAP_PASSWORD</o:Password>
			</o:UsernameToken>
		</o:Security>
	</s:Header>
	<s:Body
		xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
		xmlns:xsd="http://www.w3.org/2001/XMLSchema">
		<CreateRequest
			xmlns="http://exacttarget.com/wsdl/partnerAPI">
			<Options>
				<RequestType>Asynchronous</RequestType>
				<SendResponseTo>
					<ResponseType>HTTPPost</ResponseType>
					<ResponseAddress>https://example.com/bc3497e8-cb7d-41da-9628-50c060bf95c1</ResponseAddress>
					<RespondWhen>OnError</RespondWhen>
					<IncludeResults>false</IncludeResults>
				</SendResponseTo>
			</Options>
			<Objects xsi:type="DataExtensionObject">
				<CustomerKey>5C0623C9-B912-4726-8D61-B8EE9C0397CB</CustomerKey>
				<Properties>
					<Property>
						<Name>ContactKey</Name>
						<Value>Key1</Value>
					</Property>
					<Property>
						<Name>AddressId</Name>
						<Value>Address1</Value>
					</Property>
				</Properties>
				<Properties>
					<Property>
						<Name>ContactKey</Name>
						<Value>Key2</Value>
					</Property>
					<Property>
						<Name>AddressId</Name>
						<Value>Address2</Value>
					</Property>
				</Properties>
			</Objects>
		</CreateRequest>
	</s:Body>
</s:Envelope>
```

## Retrieve Results Only for Failed Objects

If your upsert call results in an error, issue a `RetrieveRequest` call that includes the request ID. The response lists the items in the batch that failed. You can then retry the objects that failed, rather than upserting the entire batch again. This process results in better performance and requires you to make fewer API calls.

When a failure occurs, the body of the HTTP postback contains a `RequestID` value. Use this ID in the query in your Retrieve request.

You can retrieve detailed results by filtering for the request ID and an error code that’s greater than 0 in the `FilterPart` object in the `RetrieveRequest` object. The API returns a `ResultItem` object, which contains an `OrdinalID` value for the object that resulted in failure. Use the ordinal ID to identify the row that failed.

This example SOAP envelope contains a `Filter` element with two operands. The first operand ensures that only results for the specific request ID are returned. The second operand ensures that only results where the error code is greater than 0 are returned. An error code greater than 0 indicates that an error occurred.

```xml
<s:Envelope
	xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"
	xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
	<s:Header>
		<o:Security s:mustUnderstand="1"
			xmlns:o="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
			  <o:UsernameToken u:Id="uuid-01983cd5-4bc1-4b94-9342-492c53e20aa3-1">
				<o:Username>SOAP_USERNAME</o:Username>
				<o:Password>SOAP_PASSWORD</o:Password>
			</o:UsernameToken>
		</o:Security>
	</s:Header>
	<s:Body
		xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
		xmlns:xsd="http://www.w3.org/2001/XMLSchema">
		<RetrieveRequestMsg
			xmlns="http://exacttarget.com/wsdl/partnerAPI">
			<RetrieveRequest>
				<ObjectType>ResultItem</ObjectType>
				<Properties>StatusCode</Properties>
				<Properties>StatusMessage</Properties>
				<Properties>OrdinalID</Properties>
				<Properties>ErrorCode</Properties>
				<Properties>RequestID</Properties>
				<Filter xsi:type="ComplexFilterPart">
					<LeftOperand xsi:type="SimpleFilterPart">
						<Property>RequestID</Property>
						<Value>9a67a7ed-811f-4a55-8d57-ff26a2ee07c5</Value>
					</LeftOperand>
					<LogicalOperator>AND</LogicalOperator>
					<RightOperand xsi:type="SimpleFilterPart">
						<Property>ErrorCode</Property>
						<SimpleOperator>greaterThan</SimpleOperator>
						<Value>0</Value>
					</RightOperand>
				</Filter>
			</RetrieveRequest>
		</RetrieveRequestMsg>
	</s:Body>
</s:Envelope>
```

## Use Query Strings to Increase Postback Security

Postbacks are encrypted in transit using HTTPS. For additional security, configure the URL in the `ResponseAddress` property to include query string parameters, and use those parameters for client-side processing. The API server isn’t able to retrieve credentials from another source before it sends the postback. However, you can provide the credential values in the query string parameters, as shown in this example.

```xml
<ResponseAddress>https://example.com/c19dca32-a858-41e7-8e53-ec17eaef9bbf?un=my_user&amp;pw=my_pass&amp;auth=auth_code</ResponseAddress>
```

Another way to improve security is to [use IP allow-listing](https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_inclusion.htm). Configure your server to only allow postbacks from Marketing Cloud Engagement.
