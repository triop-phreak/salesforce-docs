---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f115ca115b93b20ff6d0dfbd8cb777ac35ada945265eaa4101127b5d4e700af2
title: Cancel a Scheduled Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/canceling_a_scheduled_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/canceling_a_scheduled_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a85ea443415ecc1abcb8f3689e44f5d2256209f7701847a23b45c5a1e340e72
products:
  - Marketing Cloud Engagement
---
# Cancel a Scheduled Send

If you don’t want to send a scheduled message, cancel it. For example, if an email message contains outdated or incorrect information, cancel it to prevent it from being sent.

## Sample SOAP Envelope

This code example shows how to cancel a single instance of a scheduled send.

```xml
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Perform</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options></Options>
      <Action>cancel</Action>
      <Definitions>
        <Definition xsi:type="Send">
          <ModifiedDate xsi:nil="true"></ModifiedDate>
          <ID>29605</ID>
          <ObjectID xsi:nil="true"></ObjectID>
          <NumberSent xsi:nil="true"></NumberSent>
          <NumberDelivered xsi:nil="true"></NumberDelivered>
          <SentDate xsi:nil="true"></SentDate>
        </Definition>
      </Definitions>
    </PerformRequestMsg>
  </s:Body>
</s:Envelope>
```
