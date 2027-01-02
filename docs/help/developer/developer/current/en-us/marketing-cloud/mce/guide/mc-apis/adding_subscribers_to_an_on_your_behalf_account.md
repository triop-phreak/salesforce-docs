---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05fa203495123dc89a0aa12e4e7530f70a920362c08b8a49f69419ade1df9ffd
title: Add Subscribers to an On-Your-Behalf Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/adding_subscribers_to_an_on_your_behalf_account.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_subscribers_to_an_on_your_behalf_account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bb7fe17e96ca5720876c63e681248824bad9fb6c2c930b032d474a98a793d8e
products:
  - Marketing Cloud Engagement
---
# Add Subscribers to an On-Your-Behalf Account

Use On-Your-Behalf accounts to send messages from a central managing account. Messages that you send in this way include the From address of the On-Your-Behalf user.

When you add subscribers to an On-Your-Behalf account, messages sent from the managing account target the appropriate subscribers.

## Sample SOAP Envelope

This example code creates a subscriber in an On-Your-Behalf account.

```xml
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Create</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options></Options>
      <Objects xsi:type="Subscriber">
        <ObjectID xsi:nil="true"></ObjectID>
        <EmailAddress>help@example.com</EmailAddress>
        <Attributes>
          <Name>ChannelMemberID</Name>
          <Value>123</Value>
        </Attributes>
        <!-- Lists tag is optional. If not included they are added to All Subscribers only -->
        <Lists>
          <ID>123</ID>
          <ObjectID xsi:nil="true" />
        </Lists>
      </Objects>
    </CreateRequest>
  </s:Body>
</s:Envelope>
```

## Related Items

- [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)
