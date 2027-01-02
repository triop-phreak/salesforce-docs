---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f19d8955fb709a3346eaae999e7e7fa100d46ec0f88b20ae9abe593152e10dec
title: Allocate Scorecard Emissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-supplier-management-allocate.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-supplier-management-allocate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3294bc5776ea938b4a688e0ccf54427b9cc3d963e505942d709a9963d157f80f
products:
  - Net Zero
---

# Allocate Scorecard Emissions

Allocate final emissions to procurement items. Update the AllocationStatus field on the scorecard on a successful allocation. The API allocates final emissions to procurement items based on the calculated value of the FinalScorecardEmissions field.

## Special Access Rules

To use this resource, you must have AllowSCExternalEngMgmt enabled in your Salesforce organization.

## Resource


```nolang
/connect/sustainability/supplier-management/allocate-procurement-items/${scorecardId}
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v55.0/connect​​​/sustainability/supplier-management/allocate-procurement-items/0rqRM0000004C98YAE
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

**See Also**  


-   [*Net Zero Cloud Calculations*: Sustainability Scorecard](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_calc_sustainability_scorecard.htm)

## Response Body for POST

[SC Scorecard Allocate Emissions](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-s-c-scorecard-allocate-emissions-output.md)

