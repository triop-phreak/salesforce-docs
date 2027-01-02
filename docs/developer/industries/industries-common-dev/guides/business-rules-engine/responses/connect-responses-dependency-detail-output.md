---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94445f3507c62a89a6a1b51532720b0707a5ff6059715fdc38dd7a32e235c732
title: Dependency Detail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-dependency-detail-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-dependency-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9530be9e9a5c0f733f3f74d1bbad06fe2677dd8a9d1acb5d18c5cf901a3f5528
products:
  - Industry Solutions
---

# Dependency Detail Output

Output representation of the expression set version dependencies.

| Property Name      | Type   | Description                                                                                                                                                | Filter Group and Version | Available Version |
| ------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`          | String | Name of the expression set version dependency detail API.                                                                                                  | Small, 58.0              | 58.0              |
| `id`               | String | ID of the expression set version dependency. <br>Note: This ID can be used as the ID of the expression set, decision matrix, or decision table.            | Small, 58.0              | 58.0              |
| `lastModifiedDate` | String | Date on which the dependency was modified last.                                                                                                            | Small, 58.0              | 58.0              |
| `name`             | String | Expression set version dependency name.                                                                                                                    | Small, 58.0              | 58.0              |
| `type`             | String | Type of the expression set version dependencies.<br>Possible values:<br><ul><li>`DecisionMatrix`</li><li>`DecisionTable`</li><li>`ExpressionSet`</li></ul> | Small, 58.0              | 58.0              |
