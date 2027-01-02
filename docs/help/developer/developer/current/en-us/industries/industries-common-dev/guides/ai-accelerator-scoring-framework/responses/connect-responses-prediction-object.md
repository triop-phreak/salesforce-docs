---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cfb7e727bdaa95203a4dfa4effa302178c524c3962a65f2e42293203f0bc2be
title: Prediction Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-prediction-object.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 943b2896e0aa12751512745761e671533308fa9af0e62be79be489eba4761c48
products:
  - Industry Solutions
---

# Prediction Object

Output representation of the list of predictions.

| Property Name | Type                                           | Description                                                  | Filter Group and Version | Available Version |
| ------------- | ---------------------------------------------- | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `model`       | Map\<String, String>                           | The model information of a success prediction.               | Small, 53.0              | 53.0              |
| `prediction`  | [Prediction](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-predictio.md)   | The prediction details.                                      | Small, 53.0              | 53.0              |
| `status`      | String                                         | The status of the prediction request.                        | Small, 53.0              | 53.0              |
| `suggestions` | [Suggestion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-suggestio.md)[] | The details on suggestions on how to improve the prediction. | Small, 54.0              | 54.0              |
