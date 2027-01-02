---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6b8a192e0456f3e9b01f178634cd476b1876379d1db8b128361626073e23577
title: Create a Portfolio Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_portfolio_object_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_portfolio_object_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4451feea623a08ff3c124555c1b691a23cdd1524166aa0953de9e88651c774eb
products:
  - Marketing Cloud Engagement
---
# Create a Portfolio Object

Create an object in your account's portfolio via the SOAP API. The object must be located in your FTP location in order to add it to your Portfolio.

**note:** This example creates an object in a classic content portfolio.

Marketing Cloud Engagement now uses Content Builder to manage content. To interact with Content Builder programmatically, use the [Asset endpoints in the REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets).

## Code Example

This sample SOAP envelope shows how to create an image on in your Enhanced FTP location.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<SOAP-ENV:Envelope
 xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/"
 xmlns:xsd="http://www.w3.org/2001/XMLSchema"
   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
 <SOAP-ENV:Header>
  <wsse:Security
   xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
     xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
   <wsu:Timestamp>
    <wsu:Created>2008-07-02T13:01:11Z</wsu:Created>
    <wsu:Expires>2008-07-02T13:06:11Z</wsu:Expires>
   </wsu:Timestamp>
   <wsse:UsernameToken>
    <wsse:Username>XXX</wsse:Username>
    <wsse:Password
   Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXX</wsse:Password>
    <wsse:Nonce>AAUzRUrwKojyzrbRN4FAASzoew0=</wsse:Nonce>
    <wsu:Created>2008-07-02T13:01:11Z</wsu:Created>
   </wsse:UsernameToken>
  </wsse:Security>
 </SOAP-ENV:Header>
 <SOAP-ENV:Body>
  <CreateRequest
    xmlns="http://exacttarget.com/wsdl/partnerAPI">
   <Options/>
   <ns1:Objects
    xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI"
     xsi:type="ns1:Portfolio">
    <ns1:ModifiedDate
     xsi:nil="true"/>
    <ns1:ObjectID
      xsi:nil="true"/>
    <ns1:CustomerKey/>
    <ns1:Source>
     <ns1:ModifiedDate
      xsi:nil="true"/>
     <ns1:ObjectID xsi:nil="true"/>
     <ns1:URN>File://ETFTP/Import/Football.jpg</ns1:URN>
    </ns1:Source>
    <ns1:FileName>PF-20080702090111892.jpg</ns1:FileName>
   </ns1:Objects>
  </CreateRequest>
 </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## Related Items

- [Portfolio Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/portfolio.md)
- [Asset endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets)
