---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d67d29d097455146765ed8e7d065a7224b97a0b689a86a87018879faf85b074
title: Get the Fields Available for Retrieval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getting_the_fields_available_for_retrieval.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting_the_fields_available_for_retrieval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c88c51847f00291517919b988c35bd55fdc12553d2fec567e666610c7db43d66
products:
  - Marketing Cloud Engagement
---
# Get the Fields Available for Retrieval

To identify what kind of information is returned on a Retrieve call for an object, get the fields that are available for that object.

The Retrievemethod takes a list of properties to retrieve on a given object. To build a dynamic list of retrievable properties, use the Describe call and filter out the retrievable fields using the IsRetrievable property.

Use the Describe method when building your integration. However, don't use this call before every Retrieve call. These values are fairly static, so it isn’t necessary to retrieve them frequently.

## Usage Examples

This sample SOAP envelope shows how to retrieve information about the fields for the [SentEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sentevent.md) object.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<s:Envelope xmlns:s="http://www.w3.org/2003/05/soap-envelope"
            xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
            xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Describe</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <DefinitionRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
    <DescribeRequests>
      <ObjectDefinitionRequest>
      <ObjectType>SentEvent</ObjectType>
      </ObjectDefinitionRequest>
    </DescribeRequests>
    </DefinitionRequestMsg>
  </s:Body>
</s:Envelope>
```

The response contains the names, data types, and other information about the fields in the specified object.

```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
                xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
                xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <env:Header xmlns:env="http://www.w3.org/2003/05/soap-envelope">
    <wsa:Action>DescribeResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:98699d0e-c48e-4fc1-ac6a-5b516example</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:c85ffd1e-5266-4414-86fe-c0c48example</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
    <wsse:Security>
      <wsu:Timestamp wsu:Id="Timestamp-a3f9a983-fb23-450a-bf9f-e8754b70b1e8">
        <wsu:Created>2026-04-17T23:05:14Z</wsu:Created>
        <wsu:Expires>2026-04-17T23:10:14Z</wsu:Expires>
      </wsu:Timestamp>
    </wsse:Security>
  </env:Header>
  <soap:Body>
    <DefinitionResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <ObjectDefinition>
        <ObjectType>SentEvent</ObjectType>
        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>SendID</Name>
          <DataType>Int32</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>SubscriberKey</Name>
          <DataType>String</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>EventDate</Name>
          <DataType>DateTime</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>Client.ID</Name>
          <DataType>Int32</DataType>
          <IsUpdatable>false</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>EventType</Name>
          <DataType>EventType</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>true</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>BatchID</Name>
          <DataType>Int32</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>TriggeredSendDefinitionObjectID</Name>
          <DataType>String</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>ListID</Name>
          <DataType>Int32</DataType>
          <IsUpdatable>false</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>PartnerKey</Name>
          <DataType>String</DataType>
          <IsUpdatable>true</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>

        <Properties>
          <PartnerKey xsi:nil="true" />
          <ObjectID xsi:nil="true" />
          <Name>SubscriberID</Name>
          <DataType>Int32</DataType>
          <IsUpdatable>false</IsUpdatable>
          <IsRetrievable>true</IsRetrievable>
          <IsRequired>false</IsRequired>
        </Properties>
      </ObjectDefinition>
      <RequestID>3548176b-92c2-46ba-9ebc-8ab71example</RequestID>
    </DefinitionResponseMsg>
  </soap:Body>
</soap:Envelope>
```

## Related Items

- [Retrieve Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve.md)
- [Describe Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/describe.md)
