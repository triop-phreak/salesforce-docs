---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 824eeb4da62e8721a4f9a7c5fe9c356b721987ec81c15168bb38b7aa51474d35
title: Resource List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-resource-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-resource-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f518d5007f971330e2cbd7a22a48503e546c789ced8a9c7834d918e23447f8c9
products:
  - Industry Solutions
---



# Resource List Output

Output representation of the expression set version record resource list.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name | Type                                                       | Description                                                                  | Filter Group and Version | Available Version |
| ------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `details`     | [Resource Output []](connect-responses-resource-output.md) | The constant or variable values passed to the expression set version record. | Small, 53.0              | 53.0              |
