---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24b1a95dc7056ff9d673ae920dcd6ec5c054a88094c8af980410ebfdabc7335f
title: Simulation Config Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-simulation-config-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-config-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 835725255209923c6c3da71acec9759acb7ca2825a24e542a5652224b546ba98
products:
  - Industry Solutions
---



# Simulation Config Input

Input information of the configuration version to run a simulation.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

## Properties

| Name          | Type                                                                               | Description                                    | Required or Optional | Available Version |
| ------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------- | -------------------- | ----------------- |
| `versionInfo` | [Simulation Version Info Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-version-info-input.md) | The version information of the expression set. | Required             | 53.0              |
