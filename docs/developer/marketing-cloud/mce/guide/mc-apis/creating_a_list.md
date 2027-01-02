---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: beefc56ecf064b6d30953ac318a12c7b52f8144f84708169d8ea72a3bda10538
title: Create a List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffda5b668c047136cfc8d22698b2f81b54169b24f7e2031912bb0355645abb96
products:
  - Marketing Cloud Engagement
---
# Create a List

Create publication and suppression lists in Marketing Cloud Engagement by using SOAP API.

The returned List object includes a populated ID variable, which you can use in future calls.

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
      <Objects xsi:type="List">
        <ListName>Test_List_Public_1</ListName>
        <Type>Public</Type>
      </Objects>
    </CreateRequest>
  </s:Body>
</s:Envelope>
```

## See Also

- [Publication Lists](https://help.salesforce.com/articleView?id=mktg.mc_es_publication_lists.htm)
- [Suppression Lists](https://help.salesforce.com/articleView?id=mktg.mc_es_suppression_lists.htm)
- [Send Classification](https://help.salesforce.com/articleView?id=mktg.mc_es_send_classifications.htm)
- [Create Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create.md)
- [Get Started with the SOAP API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting_started_developers_and_the_exacttarget_api.md)
