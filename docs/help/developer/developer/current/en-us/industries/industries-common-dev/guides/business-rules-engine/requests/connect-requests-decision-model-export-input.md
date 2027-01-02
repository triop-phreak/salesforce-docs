---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0cd183de4036c863c5e49fc81c4870b2fcae0a7f5676a2d96ff828b5b35a6d4
title: Decision Model Export Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-model-export-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-model-export-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a38a756158805f7485686e2595a04bf68270e3efd59c69d32da27175b9ad8a43
products:
  - Industry Solutions
---

# Decision Model Export Input

Input representation of the request to export decision matrix data.

## JSON Example



```nolang
{
   "decisionModelEntityIds":[
      “0lNRO00000004f72AA”,
      “0lNRO000000rfn27AA”
   ]
}
```

## Properties

| Name                       | Type     | Description                                                | Required or Optional | Available Version |
| -------------------------- | -------- | ---------------------------------------------------------- | -------------------- | ----------------- |
| `decision​Model​EntityIds` | String[] | A list of decision matrix version IDs to export data from. | Required             | 58.0              |
