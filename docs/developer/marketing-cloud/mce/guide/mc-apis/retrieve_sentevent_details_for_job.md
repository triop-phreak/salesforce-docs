---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 358201d9541076f7fafee0edef53e61cf4363a016ed4023e01e7ce68a71d7aed
title: Retrieve SentEvent Details for Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieve_sentevent_details_for_job.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve_sentevent_details_for_job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1277d4fdb65e3a9faedf3dd37fd723f4a529790eb7f66297b507580ef913a6f
products:
  - Marketing Cloud Engagement
---
# Retrieve SentEvent Details for Job

Sent events contain information about the date and time when an email send began.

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
        <ObjectType>SentEvent</ObjectType>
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
            <Property>EventDate</Property>
            <SimpleOperator>greaterThan</SimpleOperator>
            <Value>2025-01-01T00:00:00Z</Value>
          </SimpleFilterPart>
        </Filter>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </soapenv:Body>
</soapenv:Envelope>
```
