---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 228fa15b07d13718038bbe0d06b3301a4f56c08e6ce1671949d8d6a39a5f7a96
title: Delete a Triggered Send Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/delete_a_triggered_send_definition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete_a_triggered_send_definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 447285219bac6424d24205bb4acd5891990875b58c05f9611bf3f41bf472ef2b
products:
  - Marketing Cloud Engagement
---
# Delete a Triggered Send Definition

To delete a triggered send definition, use the sample code below as a model for creating your own API request. Marketing Cloud Engagement changes the external key and name of a triggered send definition after it is deleted. This change allows you to reuse deleted names and external keys for new triggered send definitions.

**note:** API requests that refer to a deleted triggered send definition always result in failure.

## Sample SOAP Envelope

```xml
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <o:Security
      s:mustUnderstand="1"
      xmlns:o="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
      <o:UsernameToken u:Id="uuid-c10e3bda-13ef-4868-bacd-6e760cd45cf2-1">
        <o:Username>${#Project#S1:113903:UN}</o:Username>
        <o:Password>${#Project#S1:113903:PW}</o:Password>
      </o:UsernameToken>
    </o:Security>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options />
      <Objects xsi:type="TriggeredSendDefinition">
        <PartnerKey xsi:nil="true" />
        <ObjectID xsi:nil="true" />
        <CustomerKey>ExampleTSDDelete</CustomerKey>
      </Objects>
    </DeleteRequest>
  </s:Body>
</s:Envelope>
```

## Related Items

- [Triggered Emails](https://help.salesforce.com/articleView?id=mktg.mc_es_triggered_emails.htm)
