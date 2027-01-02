---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8545871a2d849f26a5ccd610c9b2c30281c315e360b081b3057727fa600b4307
title: Simulation Version Info Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-simulation-version-info-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-version-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ee419f7692b693ebb4a2bf1d4e2445edbf147a9f7cf20d84c4e8bc9ec76db8b
products:
  - Industry Solutions
---



# Simulation Version Info Input

Input information of the version details to run simulation.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

## Properties

| Name                     | Type   | Description                                                                                                                                                                | Required or Optional | Available Version |
| ------------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `configurationVersionId` | String | The ID of the expression set version record.                                                                                                                               | Required             | 53.0              |
| `effectiveDate`          | String | The expression set version that's active on this date is simulated. When multiple versions are active on the effective date, the version with higher priority is executed. | Optional             | 53.0              |
