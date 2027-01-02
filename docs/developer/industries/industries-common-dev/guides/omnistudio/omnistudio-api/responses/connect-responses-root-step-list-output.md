---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 787bbc43420c4592304f6ddce5cf65459d5158b5a327572a08fb455231540b6f
title: Root Step List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-root-step-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-root-step-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a0c6dda0d6677667f41c45050733fac4c6bc1c7b18abef8e16c2f2726341b01
products:
  - Industry Solutions
---



# Root Step List Output

Output representation of the first step of the expression set version record.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name | Type     | Description                                                                                                                            | Filter Group and Version | Available Version |
| ------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `steps`       | String[] | The first step defined in the calculation procedure version record. If the first step is a branch, then the first steps in the record. | Small, 53.0              | 53.0              |
