---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdfed843b076443e5bed0dd9397a2b2b1c073ee82e533894f6937d74b98b09d5
title: Associate Scorecard Procurement Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-supplier-management-associate.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-supplier-management-associate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ab091739334932e9633dbe9a79f357fd1791d07459e0a0584cdccc04970d2e1
products:
  - Net Zero
---

# Associate Scorecard Procurement Items

Associate procurement items from supplier management to the active scorecard. Only procurement items with an unpopulated lookup can be associated with the scorecard. The API collects the procurement items that lie in between the StartDate and the EndDate as per the scorecard.

## Special Access Rules

To use this resource, you must have read access on the SustainabilityScorecard object and write access to corresponding procurement items. Also enable AllowSCExternalEngMgmt in your Salesforce organization.

## Resource


```nolang
/connect/sustainability/supplier-management/associate-procurement-items/${scorecardId}
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v55.0/connect​​​/sustainability/supplier-management/associate-procurement-items/0rqRM0000004C98YAE
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Response Body for POST

[SC Scorecard Associate Scorecard](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-s-c-scorecard-associate-scorecard-output.md)

