---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 075dbb9350c50e4b75ed2f07c2d2180a912cb88b1f6c4ba118e04214423b1284
title: Retrieving Account Object Using The CustomerKey Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_account_object_using_the_partnerkey_attribute.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_account_object_using_the_partnerkey_attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1e3ddf3f55ced4f66fb5c8aceffe3e128a9952efbf9b0a439bc4a088710374e
products:
  - Marketing Cloud Engagement
---
# Retrieving Account Object Using The CustomerKey Attribute

Use the [Retrieve()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve.md) method on the [CustomerKey](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/customer_key.md) attribute to retrieve information about the account, such as its name and [account type](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accounttypeenum.md).

## Sample SOAP Envelope

```xml
<?xml version="1.0" encoding="UTF-8"?>
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Retrieve</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_DOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <RetrieveRequest>
        <ObjectType>Account</ObjectType>
        <Properties>AccountType</Properties>
        <Properties>CustomerKey</Properties>
        <Properties>EditionID</Properties>
        <Properties>ID</Properties>
        <Properties>Name</Properties>
        <Properties>ObjectState</Properties>
        <Properties>ParentID</Properties>
        <Properties>PartnerKey</Properties>
        <QueryAllAccounts>true</QueryAllAccounts>
        <Filter
          xsi:type="ns1:SimpleFilterPart"
          xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
          <Property>CustomerKey</Property>
          <SimpleOperator>equals</SimpleOperator>
          <Value>676f68a3-741d-4964-b2ef-d90c405b4ba2</Value>
        </Filter>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </s:Body>
</s:Envelope>
```

## Sample SOAP Response

The response contains the specified fields from the request.

```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope
  xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <env:Header xmlns:env="http://www.w3.org/2003/05/soap-envelope">
    <wsa:Action>RetrieveResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:ae71ff4e-9f23-4978-b683-cd18a17dc8ec</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:0556486a-10f6-421f-8702-c0ca1dd1878e</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
    <wsse:Security>
      <wsu:Timestamp wsu:Id="Timestamp-9ff03292-3917-43fb-9eb9-a5a279de1309">
        <wsu:Created>2025-01-27T22:55:21Z</wsu:Created>
        <wsu:Expires>2025-01-27T23:00:21Z</wsu:Expires>
      </wsu:Timestamp>
    </wsse:Security>
  </env:Header>
  <soap:Body>
    <RetrieveResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <OverallStatus>OK</OverallStatus>
      <RequestID>c455bc27-38f5-41e8-b04c-9a8793255104</RequestID>
      <Results xsi:type="Account">
        <PartnerKey />
        <ID>987654</ID>
        <ObjectID xsi:nil="true" />
        <CustomerKey>676f68a3-741d-4964-b2ef-d90c405b4ba2</CustomerKey>
        <ObjectState />
        <AccountType>CONNECT</AccountType>
        <ParentID>0</ParentID>
        <Name>Northern Trail Outfitters</Name>
        <EditionID>2</EditionID>
        <Subscription xsi:nil="true" />
      </Results>
    </RetrieveResponseMsg>
  </soap:Body>
</soap:Envelope>
```
