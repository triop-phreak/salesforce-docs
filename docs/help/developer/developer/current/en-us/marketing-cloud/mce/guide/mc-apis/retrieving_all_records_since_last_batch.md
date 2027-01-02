---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 438c2e182326c9c7438e92b09869ddc76759c64d96cfac04d9967ac40fdf3619
title: Retrieve All Records Since the Last Batch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_all_records_since_last_batch.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_all_records_since_last_batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4b2949d34479fd63f741bbe170bac492c2a98d65dc4eac66a06ef11e9d985d4
products:
  - Marketing Cloud Engagement
---
# Retrieve All Records Since the Last Batch

To retrieve only the records added since your previous request, set the `RetrieveAllSinceLastBatch` property to `true` in a [RetrieveRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieverequest.md). This approach reduces the time and resources needed to return results.

**note:** Marketing Cloud Engagement retains the history of your `RetrieveAllSinceLastBatch` requests for 30 days after each request. To make sure that each request returns only the new records since your last request, run a retrieve request with the same object, properties, and filter at least one time every 30 days. If more than 30 days pass between identical retrieve requests, your next request returns all matching records.

## Usage

This code example retrieves only the new `SentEvent` records since the last time you ran a retrieve request with the same properties.

```xml
<Envelope
  xmlns="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <Header>
    <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
  </Header>
  <Body>
    <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <RetrieveRequest>
        <ObjectType>SentEvent</ObjectType>
        <Properties>SubscriberKey</Properties>
        <Properties>EventDate</Properties>
        <QueryAllAccounts>false</QueryAllAccounts>
        <Filter xsi:type="SimpleFilterPart">
          <Property>SendID</Property>
          <SimpleOperator>equals</SimpleOperator>
          <Value>12345</Value>
        </Filter>
        <RetrieveAllSinceLastBatch>true</RetrieveAllSinceLastBatch>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </Body>
</Envelope>
```

The `RetrieveResponseMsg` object in the response contains a list of matching records.

```xml
<soap:Envelope
  xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <soap:Header>
    <wsa:Action>RetrieveResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:cdb7b621-8341-4a35-840d-c4ec56fb8a6d</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:e6a83541-3ae7-412d-9412-d40ee321c4aa</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
  </soap:Header>
  <soap:Body>
    <RetrieveResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <OverallStatus>OK</OverallStatus>
      <RequestID>cefcfd29-d44f-4bbd-9188-e2bd51e2de5f</RequestID>
      <Results xsi:type="SentEvent">
        <PartnerKey xsi:nil="true"/>
        <ObjectID xsi:nil="true"/>
        <SubscriberKey>acruz@example.com</SubscriberKey>
        <EventDate>2014-03-26T10:02:01.987</EventDate>
      </Results>
      <Results xsi:type="SentEvent">
        <PartnerKey xsi:nil="true"/>
        <ObjectID xsi:nil="true"/>
        <SubscriberKey>jsmith@example.com</SubscriberKey>
        <EventDate>2014-03-26T10:02:01.987</EventDate>
      </Results>
      <Results xsi:type="SentEvent">
        <PartnerKey xsi:nil="true"/>
        <ObjectID xsi:nil="true"/>
        <SubscriberKey>rc@example.com</SubscriberKey>
        <EventDate>2014-03-26T10:02:01.987</EventDate>
      </Results>
    </RetrieveResponseMsg>
  </soap:Body>
</soap:Envelope>
```

If you run the request again and no new `SentEvent` records exist, you see a response similar to this example.

```xml
<soap:Envelope
  xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <soap:Header>
    <wsa:Action>RetrieveResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:d6934621-4f81-452e-95f2-682b228199c5</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:84c278de-0b7c-49df-9e00-49271d603e39</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
  </soap:Header>
  <soap:Body>
    <RetrieveResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <OverallStatus>OK</OverallStatus>
      <RequestID>66d292a4-580c-43f3-bc6c-6a9ac450c382</RequestID>
    </RetrieveResponseMsg>
  </soap:Body>
</soap:Envelope>
```

## See Also

- [RetrieveRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieverequest.md)
- [SentEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sentevent.md)
