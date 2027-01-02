---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71788f9c08358d09726de8f37445308d321294c9398dbaa567eef8328992721b
title: Package dw.experience.cms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.cms.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac55f52804c0ce3542dc072c83e0245be4c684b32f2378227f6e6975056489cf
products:
  - B2C Commerce
---
# Package dw.experience.cms

## Classes

| Class                                       | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [CMSRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.CMSRecord.md) | This class represents a Salesforce CMS record, exposing its: <ul> <li>`id`, see [getID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.CMSRecord.md#getid)</li> <li>`type`, see [getType()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.CMSRecord.md#gettype)</li> <li>`attributes`, see [getAttributes()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.CMSRecord.md#getattributes)</li> </ul> The `attributes` are key value pairs: <ul> <li>the key being the attribute id as given in the `type.attribute_definitions` entries</li> <li>the value being a DWScript API object resolved from the raw attribute value based on the attribute type as given in the `type.attribute_definitions` entries (similar to how [ComponentScriptContext.getContent()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.md#getcontent) exposes the raw attribute value of a [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring) in shape of a DWScript API object based on the attribute type)</li> </ul> |
