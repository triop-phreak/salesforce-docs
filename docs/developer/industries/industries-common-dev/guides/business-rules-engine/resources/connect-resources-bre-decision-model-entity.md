---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 423085eec38edd330767d5f39b70f0f0b101d5d2f9cb39e0fa46628d98ed0763
title: Decision Model Notation Export (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/connect-resources-bre-decision-model-entity.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-decision-model-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25be31734560dff67e87a54bd1c00c1def20d30449fd1f242f97e023232464b1
products:
  - Industry Solutions
---

# Decision Model Notation Export (POST)

Export decision matrix data to a file in the DMN (Decision Model Notation) format, an easily readable format for business rules designed by Object Management Group.

## Resource



```nolang
/connect/business-rules/decision-models/export
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/business-rules/decision-models/export
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

POST

**See Also**

- [DMN (Decision Model Notation)](https://www.omg.org/dmn/#:~:text=DMN%20is%20a%20modeling%20language,monitor%20their%20application%3B%20business%20analysts.)

## Request Body for POST

### JSON Example



```nolang
{
   "decisionModelEntityIds":[
      “0lNRO00000004f72AA”,
      “0lNRO000000rfn27AA”
   ]
}
```

### Properties

| Name                       | Type     | Description                                                | Required or Optional | Available Version |
| -------------------------- | -------- | ---------------------------------------------------------- | -------------------- | ----------------- |
| `decision​Model​EntityIds` | String[] | A list of decision matrix version IDs to export data from. | Required             | 58.0              |

## Response Body for POST

[Decision Model Export Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-model-export-output.md)
