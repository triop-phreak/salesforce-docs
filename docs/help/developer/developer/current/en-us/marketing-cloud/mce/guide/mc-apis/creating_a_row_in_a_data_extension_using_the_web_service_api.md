---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5ffd5c5bcc94dc19311657162312529550b7d3200feabce1e4ce123e4f44eed
title: Create a Row in a Data Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_row_in_a_data_extension_using_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_row_in_a_data_extension_using_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dcb93ac4fbd36d1c27e1ea8cbf678936b0a5d89de609e75b41e0110f8d9a74b
products:
  - Marketing Cloud Engagement
---
# Create a Row in a Data Extension

Use the [create](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create.md) method on the `DataExtensionObject` object to add rows to an existing data extension.

## Sample SOAP Request

This sample SOAP envelope shows how to add a row to a data extension.

```xml
<s:Envelope xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Create</a:Action>
    <a:To s:mustUnderstand="1">
      https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options />
      <Objects xsi:type="ns1:DataExtensionObject"
        xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
        <CustomerKey>82205473-5816-41f2-a0f6-06dccba11426</CustomerKey>
        <Properties>
          <Property>
            <Name>MemberId</Name>
            <Value>eaee631d-843c-4ca5-8805-fbf6e3687a08</Value>
          </Property>
          <Property>
            <Name>FirstName</Name>
            <Value>D'Angelo</Value>
          </Property>
          <Property>
            <Name>Surname</Name>
            <Value>Cunningham</Value>
          </Property>
          <Property>
            <Name>Area</Name>
            <Value>Southwark</Value>
          </Property>
          <Property>
            <Name>RewardsTier</Name>
            <Value>1</Value>
          </Property>
          <Property>
            <Name>RewardsPoints</Name>
            <Value>1234</Value>
          </Property>
        </Properties>
      </Objects>
    </CreateRequest>
  </s:Body>
</s:Envelope>
```

## Sample SOAP Response

The response confirms that the information was inserted into the data extension.

```xml
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <env:Header xmlns:env="http://www.w3.org/2003/05/soap-envelope">
    <wsa:Action>CreateResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:12d15a6b-a306-4b88-b533-962c87e9343e</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:6c1a56e3-9028-49e6-8941-5fdd9cede8ed</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous
    </wsa:To>
    <wsse:Security>
      <wsu:Timestamp wsu:Id="Timestamp-f0c4575e-3a6a-418b-917f-abcc09ed9071">
        <wsu:Created>2024-07-10T21:12:28Z</wsu:Created>
        <wsu:Expires>2024-07-10T21:17:28Z</wsu:Expires>
      </wsu:Timestamp>
    </wsse:Security>
  </env:Header>
  <soap:Body>
    <CreateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results xsi:type="DataExtensionCreateResult">
        <StatusCode>OK</StatusCode>
        <StatusMessage>Created DataExtensionObject</StatusMessage>
        <OrdinalID>0</OrdinalID>
        <NewID>0</NewID>
        <Object xsi:type="DataExtensionObject">
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <CustomerKey>82205473-5816-41f2-a0f6-06dccba11426</CustomerKey>
          <Properties>
            <Property>
              <Name>MemberId</Name>
              <Value>eaee631d-843c-4ca5-8805-fbf6e3687a08</Value>
            </Property>
            <Property>
              <Name>FirstName</Name>
              <Value>D'Angelo</Value>
            </Property>
            <Property>
              <Name>Surname</Name>
              <Value>Cunningham</Value>
            </Property>
            <Property>
              <Name>Area</Name>
              <Value>Southwark</Value>
            </Property>
            <Property>
              <Name>RewardsTier</Name>
              <Value>1</Value>
            </Property>
            <Property>
              <Name>RewardsPoints</Name>
              <Value>1234</Value>
            </Property>
          </Properties>
        </Object>
      </Results>
      <RequestID>bede9435-ae33-4ad5-b68d-3a6fbdd8eef5</RequestID>
      <OverallStatus>OK</OverallStatus>
    </CreateResponse>
  </soap:Body>
</soap:Envelope>
```
