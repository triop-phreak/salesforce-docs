---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a478502397a7ca8586a62fbdd39f50d947dc977f6151648fb831570480f2c55
title: Retrieve a Send Summary by JobID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/summary_of_send_using_jobid.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/summary_of_send_using_jobid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e1047de9ccb1c242fdbc45366cec204a6ba7141dd33a180a622a2dafdb9db16
products:
  - Marketing Cloud Engagement
---
# Retrieve a Send Summary by JobID

To view information about the ways that your subscribers interact with your email sends, retrieve a send summary. Use this information plan future sends based on prior performance.

When you send an email, the API returns a JobID that you can use to retrieve send statistics. This sample SOAP envelope retrieves send details based on the JobID of the send.

```xml
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Retrieve</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <RetrieveRequest>
        <ObjectType>Send</ObjectType>
        <Properties>SentDate</Properties>
        <Properties>UniqueOpens</Properties>
        <Properties>NumberSent</Properties>
        <Properties>NumberDelivered</Properties>
        <Properties>HardBounces</Properties>
        <Properties>SoftBounces</Properties>
        <Filter xsi:type="SimpleFilterPart">
          <Property>ID</Property>
          <SimpleOperator>equals</SimpleOperator>
          <Value>12043295</Value>
        </Filter>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </s:Body>
</s:Envelope>
```
