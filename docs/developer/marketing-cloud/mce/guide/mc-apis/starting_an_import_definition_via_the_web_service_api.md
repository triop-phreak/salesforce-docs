---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ada46cad5666d87d375b51012c2968d8575bc4aa0c0e1f89d28e93bdb23646d
title: Start an Import Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/starting_an_import_definition_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/starting_an_import_definition_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b3513a9f085497e235d47c71dc77594f336e2d34267294b70816168c9005eac
products:
  - Marketing Cloud Engagement
---
# Start an Import Definition

Import data into your Marketing Cloud Engagement account programmatically by using the Perform method on an import definition.

## Code Example

This sample SOAP envelope triggers an import job by specifying the customer key of the import definition.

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
      <Action>start</Action>
      <Definitions>
        <Definition xsi:type="ImportDefinition">
          <ObjectID xsi:nil="true"></ObjectID>
          <CustomerKey>2043</CustomerKey>
        </Definition>
      </Definitions>
    </PerformRequestMsg>
  </s:Body>
</s:Envelope>
```

## See Also

- _Salesforce Help_: [Considerations When Importing a File](https://help.salesforce.com/articleView?id=mktg.mc_as_use_an_import_activity.htm)
