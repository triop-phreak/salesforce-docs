---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4970d9894257574a145654039245b54ed4050d13f3c2306c557f443859ed5da8
title: Delete a Row from a Data Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleting_a_row_from_a_data_extension_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleting_a_row_from_a_data_extension_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bad96bea4a2d321e3270bb728f52ee3cf3d55cf1f624a68a721b595e0c44e012
products:
  - Marketing Cloud Engagement
---
# Delete a Row from a Data Extension

Use the [delete](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete.md) method on the `DataExtensionObject` object to delete a row from a data extension.

**important:** When you use the [retrieve](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve.md) method to get a column that contains the `Date` data type, SOAP API returns a value that’s rounded to the nearest second, followed by AM or PM. This behavior occurs even when the source timestamp contains millisecond data. If you use a `Date` column as a primary key, it can prevent you from retrieving unique rows. Use caution when you delete rows that you obtained by using the `retrieve` method if the data extension those rows belong to uses a `Date` value as a primary key.

## Sample SOAP Request

This sample SOAP envelope shows how to delete a row from a data extension. This example uses a specific value in a `MemberId` field to identify the row to delete.

```xml
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Delete</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options></Options>
      <Objects xsi:type="DataExtensionObject">
        <CustomerKey>C8838DA2-F682-4DA1-B5E2-AFDD1B39CBAF</CustomerKey>
        <Keys>
          <Key>
            <Name>MemberId</Name>
            <Value>6d028f76-d945-43ea-8878-8cc6302daf1f</Value>
          </Key>
        </Keys>
      </Objects>
    </DeleteRequest>
  </s:Body>
</s:Envelope>
```

## Sample SOAP Response

If the row and value from the request is found in the data extension, the row is deleted. The response confirms which rows were deleted.

```xml
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <env:Header xmlns:env="http://www.w3.org/2003/05/soap-envelope">
    <wsa:Action>DeleteResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:f292ae97-8d18-4d17-9a81-4cec158d5467</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:c882005d-4867-4658-a7d3-91f5eeb00324</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous
    </wsa:To>
    <wsse:Security>
      <wsu:Timestamp wsu:Id="Timestamp-c660e7b7-8efe-4645-98c7-bf5ae677f86d">
        <wsu:Created>2024-07-10T18:41:23Z</wsu:Created>
        <wsu:Expires>2024-07-10T18:46:23Z</wsu:Expires>
      </wsu:Timestamp>
    </wsse:Security>
  </env:Header>
  <soap:Body>
    <DeleteResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results xsi:type="DataExtensionDeleteResult">
        <StatusCode>OK</StatusCode>
        <StatusMessage>Deleted DataExtensionObject</StatusMessage>
        <OrdinalID>0</OrdinalID>
        <Object xsi:type="DataExtensionObject">
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <CustomerKey>C8838DA2-F682-4DA1-B5E2-AFDD1B39CBAF</CustomerKey>
          <Keys>
            <Key>
              <Name>MemberId</Name>
              <Value>6d028f76-d945-43ea-8878-8cc6302daf1f</Value>
            </Key>
          </Keys>
        </Object>
      </Results>
      <RequestID>e046d973-289f-45ce-a804-e78fe3486f55</RequestID>
      <OverallStatus>OK</OverallStatus>
    </DeleteResponse>
  </soap:Body>
</soap:Envelope>
```

## See Also

- [Retrieve Data from a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_data_from_a_data_extension.md)
