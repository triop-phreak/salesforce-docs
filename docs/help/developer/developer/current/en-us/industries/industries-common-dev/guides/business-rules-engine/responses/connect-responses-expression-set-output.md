---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3242869edcc96f7568990a0078c0c9ff5d7542dc14b4713570975d1c5ffcfa28
title: Expression Set Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f46f4408709347ce773f4b645ed14de87a7370f51e18fe03c3615f289b37b3c
products:
  - Industry Solutions
---

# Expression Set Output

Output representation of the expression set create, update and delete request.

| Property Name         | Type                                                                                 | Description                                                                                                                                                                                                                                                                          | Filter Group and Version | Available Version |
| --------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `api​Name`            | String                                                                               | Unique name of the expression set.                                                                                                                                                                                                                                                   | Small, 58.0              | 58.0              |
| `context​Definitions` | [Context ​Definition Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-output.md)         | List of context definitions in an expression set.                                                                                                                                                                                                                                    | Small, 58.0              | 58.0              |
| `description`         | String                                                                               | Description of the expression set.                                                                                                                                                                                                                                                   | Small, 58.0              | 58.0              |
| `error`               | [Expression Set​ Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-error.md)                   | Details of the error message in the case of failure of the expression set create request.                                                                                                                                                                                            | Small, 58.0              | 58.0              |
| `id`                  | String                                                                               | ID of the expression set.                                                                                                                                                                                                                                                            | Small, 58.0              | 58.0              |
| `name`                | String                                                                               | Name of the expression set.                                                                                                                                                                                                                                                          | Small, 58.0              | 58.0              |
| `status`              | String                                                                               | Response status of the expression set.<br>Valid values are:<br><ul><li>`Failed`</li><li>`Success`</li></ul>                                                                                                                                                                          | Small, 58.0              | 58.0              |
| `usage​Type`          | String                                                                               | Usage type of the expression set.<br>Valid value is `Bre`. The default value is `Bre`.<br>When Business Rules Engine is enabled for a Salesforce org, the default value is `Bre`. Other usage types may be available to you depending on your industry solution and permission sets. | Small, 58.0              | 58.0              |
| `versions`            | [Expression Set​ Version Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-version-output.md) | List of the expression set versions.                                                                                                                                                                                                                                                 | Small, 58.0              | 58.0              |
