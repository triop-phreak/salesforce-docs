---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe663393db6cb2fd19324bac518ded1f5889f53754afded2ab51d8e9690a571f
title: Retrieve Additional Email Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_additional_email_attributes.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_additional_email_attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b04d865e637f5146925b625acf1e82286594b33ebed4ff46bf19d6eebf028b6
products:
  - Marketing Cloud Engagement
---
# Retrieve Additional Email Attributes

Retrieve additional information about an email. This information can help you understand how the email message was intended to be used. You can also use this information with your web analytics connector to retrieve email attribute data and return it to your web analytics service.

## Sample SOAP Envelope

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
        <ObjectType>SendAdditionalAttribute</ObjectType>
        <Properties>Client.ID</Properties>
        <Properties>AttributeName</Properties>
        <Properties>AttributeValue</Properties>
        <Properties>EmailID</Properties>
        <Properties>SendID</Properties>
        <Filter xsi:type="ns1:SimpleFilterPart"
          xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
          <Property>SendID</Property>
          <SimpleOperator>equals</SimpleOperator>
          <Value>12345</Value>
        </Filter>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </Body>
</Envelope>
```

## See Also

- _Salesforce Help_: [Web Analytics Connector](https://help.salesforce.com/articleView?id=mktg.mc_wa_web_analytics_connector.htm)
