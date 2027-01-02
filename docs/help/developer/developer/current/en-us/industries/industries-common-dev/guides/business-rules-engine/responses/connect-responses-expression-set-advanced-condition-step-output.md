---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23c4301eca423118df1310ed2e12bb5be855a51181de7f6a17b70b35bcf5a964
title: Expression Set Advanced Condition Step
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-advanced-condition-step-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-advanced-condition-step-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9412c1f4e02730a2418af022872ddbe7c7f099303c61238993e8d4f869a5c6f0
products:
  - Industry Solutions
---

# Expression Set Advanced Condition Step

Output representation of an advanced condition step in an expression set.

| Property Name      | Type                                                                                               | Description                                                                                                                | Filter Group and Version | Available Version |
| ------------------ | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `condition​Logic`  | String                                                                                             | Condition that’s defined for the advanced condition. For example, all conditions are met or any of the conditions are met. | Small, 58.0              | 58.0              |
| `criteria`         | [Expression Set Condition Criteria](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-condition-criteria-output.md) | List of condition criteria in an expression set.                                                                           | Small, 58.0              | 58.0              |
| `result​Parameter` | String                                                                                             | Expression set definition version variable associated with the result of this step.                                        | Small, 58.0              | 58.0              |
