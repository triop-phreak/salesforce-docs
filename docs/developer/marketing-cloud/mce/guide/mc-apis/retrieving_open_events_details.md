---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5810a706bc9b6990bec7cbc9d3a966647c0e5a16c76adde22b8e5dab884690fa
title: Retrieve Open Events Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_open_events_details.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_open_events_details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f797fec24123c70de1cf9d95a4b473176885b727142c326a8afee3734bf1276c
products:
  - Marketing Cloud Engagement
---
# Retrieve Open Events Details

Open events contain information about the subscribers who opened your email sends and when they opened them.

Use this code example as a guide for creating your own API calls.

```xml
<soapenv:Envelope
  xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <soapenv:Header>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </soapenv:Header>
  <soapenv:Body>
    <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <RetrieveRequest>
        <ObjectType>OpenEvent</ObjectType>
        <Properties>SubscriberKey</Properties>
        <Properties>EventDate</Properties>
        <Properties>BatchID</Properties>
        <Properties>TriggeredSendDefinitionObjectID</Properties>
        <Properties>Client.ID</Properties>
        <Properties>SendID</Properties>
        <Properties>SubscriberID</Properties>
        <Properties>EmailAddress</Properties>
        <Filter>
          <SimpleFilterPart>
            <Property>SubscriberKey</Property>
            <SimpleOperator>in</SimpleOperator>
            <Value>SUBSCRIBER_KEY_1</Value>
            <Value>SUBSCRIBER_KEY_2</Value>
            <Value>SUBSCRIBER_KEY_3</Value>
          </SimpleFilterPart>
        </Filter>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </soapenv:Body>
</soapenv:Envelope>
```
