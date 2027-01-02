---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d159c0b8fa588f64b9e2e84249a99080faf33b8a37ea34bafd5d7600aa948e10
title: Recommendation Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-recommendation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0bfbcd8e772524c7e5474b119f5feac27e4b5b118ad1c0e9a8e657911029d58
products:
  - Industry Solutions
---

# Recommendation Details

Specifies the recommendation details returned by the recommendation request.

| Property Name               | Type                                                                                 | Description                                                                                                          | Filter Group and Version | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `acceptanceLabel`           | String                                                                               | The text indicating user acceptance of the recommendation.                                                           | Small, 56.0              | 56.0              |
| `actionReferenceId`         | String                                                                               | The ID of the action to perform, for example, launching a flow.                                                      | Small, 56.0              | 56.0              |
| `actionReference​Label`     | String                                                                               | The label of the action to perform, for example, launching a flow.                                                   | Small, 56.0              | 56.0              |
| `actionReference​Name`      | String                                                                               | The name of the action to perform, for example, launching a flow.                                                    | Small, 56.0              | 56.0              |
| `actionStrategy​Parameters` | [Recommendation Action Parameters](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-recommendation-action-param.md) | The list of parameters to pass to the flow action based on the user’s acceptance or rejection of the recommendation. | Small, 56.0              | 56.0              |
| `actionType`                | String                                                                               | The type of action.                                                                                                  | Small, 56.0              | 56.0              |
| `description`               | String                                                                               | The description of the recommendation.                                                                               | Small, 56.0              | 56.0              |
| `id`                        | String                                                                               | The ID of the recommendation.                                                                                        | Small, 56.0              | 56.0              |
| `imageUrl`                  | String                                                                               | The URL of the recommendation image to display.                                                                      | Small, 56.0              | 56.0              |
| `name`                      | String                                                                               | The name of the recommendation.                                                                                      | Small, 56.0              | 56.0              |
| `rejectionLabel`            | String                                                                               | The text indicating user rejection of the recommendation.                                                            | Small, 56.0              | 56.0              |
