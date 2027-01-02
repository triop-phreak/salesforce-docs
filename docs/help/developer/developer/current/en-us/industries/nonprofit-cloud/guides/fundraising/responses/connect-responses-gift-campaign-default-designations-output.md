---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f4850b23b960876f6398d57d409212eb07d7776a4a7715bfcc5746020e72a92
title: Gift Campaign Default Designations Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-gift-campaign-default-designations-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-campaign-default-designations-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9c8211040f33b69aab167d195df6d845f6310219f24543502eed3d224118cae
products:
  - Nonprofit
---

# Gift Campaign Default Designations Output

Output representation of a list of default designations associated with a gift campaign record.

## JSON Example



```nolang
{{
   "campaignDefaultDesignations":[
      {
         "designationId":"6gdRM000000000LYAQ",
         "designationName": "Default Designation",
         "percent":50
      },
      {
         "designationId":"6gdxx000004WhULAA0",
         "designationName": "Other Designation",
         "percent":50
      }
   ]
}

```

## Properties

| Property Name                 | Type                                                                                                                      | Description                                                               | Filter Group and Version | Available Version |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `campaignDefaultDesignations` | [Gift Campaign Default Designation Record Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-campaign-default-designation-record-output.md)[] | List of default gift designations associated with a gift campaign record. | Small, 59.0              | 59.0              |
