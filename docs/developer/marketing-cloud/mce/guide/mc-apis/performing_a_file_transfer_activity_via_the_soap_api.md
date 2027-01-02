---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dad4228ae0e8bd4c8853c3df3ebc75d1f59d87e7628723f99abf6bedda76909
title: Perform a File Transfer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/performing_a_file_transfer_activity_via_the_soap_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performing_a_file_transfer_activity_via_the_soap_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81997a46044698444be899e6b92f645f7f50e376b4073d1c52cc2baa969c2bff
products:
  - Marketing Cloud Engagement
---
# Perform a File Transfer

You can use SOAP API to perform an existing file transfer activity. This file transfer activity must be created in the web interface. You can’t retrieve, update, or delete the file transfer activity.

Use this code example to create your own call.

## Sample SOAP Envelope

```xml
<?xml version="1.0" encoding="UTF-8"?>
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<SOAP-ENV:Header>
  <wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
    <wsu:Timestamp>
    <wsu:Created>2011-06-01T14:15:09Z</wsu:Created>
    <wsu:Expires>2011-06-01T14:20:09Z</wsu:Expires>
    </wsu:Timestamp>
    <wsse:UsernameToken>
    <wsse:Username>XXXXXXX</wsse:Username>
    <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXXXXXXXX</wsse:Password>
    <wsse:Nonce>rpmRN3mmKj1d9IwkUr2hiat++rc=</wsse:Nonce>
    <wsu:Created>2011-06-01T14:15:09Z</wsu:Created>
    </wsse:UsernameToken>
  </wsse:Security>
  </SOAP-ENV:Header>
  <SOAP-ENV:Body>
  <PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
    <Options/>
    <Action>Start</Action>
    <Definitions>
    <ns1:Definition xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ns1:FileTransferActivity">
      <ns1:ModifiedDate xsi:nil="true"/>
      <ns1:ObjectID xsi:nil="true"/>
      <ns1:CustomerKey>12345</ns1:CustomerKey>
    </ns1:Definition>
    </Definitions>
  </PerformRequestMsg>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## See Also

- _Salesforce Help_: [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm)
