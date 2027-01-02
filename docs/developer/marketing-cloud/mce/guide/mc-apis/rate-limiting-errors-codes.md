---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90174167e39b380151da16966b6eef2c355f76bc5eafc8f03e4321d8b588dfd2
title: Rate Limiting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/rate-limiting-errors-codes.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/rate-limiting-errors-codes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81620a06e188371f6326e3f80dbdfb5429e5da94ca6e7c53018c2415a01762db
products:
  - Marketing Cloud Engagement
---
# Rate Limiting

If API calls from an account negatively impact system performance, Marketing Cloud Engagement temporarily throttles subsequent SOAP API calls from that account. The throttling rate is variable depending on the severity of the impact.

If your account is throttled, API requests produce HTTP 500 error messages until the issue is resolved. You can contact your Account Executive for more information about the issues that are causing your requests to be throttled.

## Sample HTTP 500 Error Payload

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
   <soap:Header>
      <wsa:Action>http://schemas.xmlsoap.org/ws/2004/08/addressing/fault</wsa:Action>
      <wsa:MessageID>urn:uuid:83defa1b-6802-439f-8a46-5331e0d23a4b</wsa:MessageID>
      <wsa:RelatesTo>urn:uuid:89a37da3-3bc0-41e7-9212-06bb4a0cf85f</wsa:RelatesTo>
      <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
      <wsse:Security>
         <wsu:Timestamp wsu:Id="Timestamp-4f0e9ddd-3041-41d7-bd72-26a67008b0b7">
            <wsu:Created>2017-02-01T19:07:24Z</wsu:Created>
            <wsu:Expires>2017-02-01T19:12:24Z</wsu:Expires>
         </wsu:Timestamp>
      </wsse:Security>
   </soap:Header>
   <soap:Body>
      <soap:Fault>
         <faultcode>soap:Server</faultcode>
         <faultstring>Rate Limited</faultstring>
         <faultactor>https://webservice.s1.qa1.exacttarget.com/Service.asmx</faultactor>
         <detail>
            <apifault xmlns="urn:fault.partner.exacttarget.com">
               <Code>17</Code>
               <Message>Rate Limited</Message>
            </apifault>
         </detail>
      </soap:Fault>
   </soap:Body>
</soap:Envelope>
```
