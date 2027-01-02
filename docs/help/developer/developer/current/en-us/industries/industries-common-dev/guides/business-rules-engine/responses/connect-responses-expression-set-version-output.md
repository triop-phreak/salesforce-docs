---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57741b55a395efc792ae7512aa5e067307c922078163ecccabb9239591855507
title: Expression Set Version Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-version-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-version-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127ba93db7ac3f2fb82581b8b717028baa2aebb2b5926b94595b1ad2e00c499c
products:
  - Industry Solutions
---

# Expression Set Version Output

Output representation of an expression set version.

| Property Name          | Type                                                                                           | Description                                                                                         | Filter Group and Version | Available Version |
| ---------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `api​Name`             | String                                                                                         | API name of the expression set version.                                                             | Small, 58.0              | 58.0              |
| `description`          | String                                                                                         | Description of the expression set version.                                                          | Small, 58.0              | 58.0              |
| `enabled`              | Boolean                                                                                        | Indicates whether the expression set version is active (`true`) or inactive (`false`).              | Small, 58.0              | 58.0              |
| `end​Date`             | String                                                                                         | Effective end date of the expression set version.                                                   | Small, 58.0              | 58.0              |
| `id`                   | String                                                                                         | ID of the expression set version.                                                                   | Small, 58.0              | 58.0              |
| `name`                 | String                                                                                         | Name of the expression set version.                                                                 | Small, 58.0              | 58.0              |
| `rank`                 | Integer                                                                                        | Rank of the expression set version.                                                                 | Small, 58.0              | 58.0              |
| `show​Expl​Externally` | Boolean                                                                                        | Indicates whether the decision explanation is exposed to community users (`true`) or not (`false`). | Small, 58.0              | 58.0              |
| `start​Date`           | String                                                                                         | Effective start date of the expression set version.                                                 | Small, 58.0              | 58.0              |
| `steps`                | [Expression Set Version Step](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-version-step-output.md)         | List of steps in an expression set.                                                                 | Small, 58.0              | 58.0              |
| `variables`            | [Expression Set Version Variable](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-version-variable-output.md) | List of variables in an expression set.                                                             | Small, 58.0              | 58.0              |
| `version​Number`       | Integer                                                                                        | Version number of the expression set version.                                                       | Small, 58.0              | 58.0              |
