---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01678d24734374e972a2bb72754acc53301a351706d7b89f54ebc32474cb4327
title: Insurance Attribute Validation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-attribute-validation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-attribute-validation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 811c6169b65c02fed58e5208787cb7e0e781f45e2cb66d4318da38d1e84c633b
products:
  - Insurance
---

# Insurance Attribute Validation Result

Output representation of the validation result for one attribute lookup. The result echoes the identifiers from the request and includes resolution guidance when the attribute definition can’t be validated.

## JSON Example


```nolang
{
  "attributeName": "Vehicle_Model",
  "isValid": false,
  "instructions": [
    {
      "code": "SF-INS-DSAV-00031",
      "message": "The specified attribute exists but is not active."
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributeCode`|String|Code of the attribute definition that corresponds to the value specified in the request.|Big, 68.0|68.0|
|`attributeId`|String|ID of the attribute definition record that corresponds to the value specified in the request.|Big, 68.0|68.0|
|`attributeName`|String|Developer name of the attribute definition that corresponds to the value specified in the request.|Big, 68.0|68.0|
|`instructions`|[Insurance Design Advisor Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.md)[]|Resolution guidance for this attribute when the attribute is invalid. Each entry includes an error code and a message. Omitted or empty when the attribute is valid. Per-attribute failures use `SF-INS-DSAV-00030` when the attribute definition isn’t found, `SF-INS-DSAV-00031` when it is inactive, and `SF-INS-DSAV-00032` when the lookup doesn’t include an attribute ID, code, or developer name.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether this attribute definition exists and is active (`true`) or not (`false`).|Big, 68.0|68.0|

