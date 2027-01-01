---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 016a8456d94ac358035f10b74df9403bb04395938f937a7afcb460d07921d9ab
title: Manage Prediction Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/einstein-discovery/guides/einstein-discovery/concept/bi-edd-prediction-service-job.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-edd-prediction-service-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eec51acd9eeb625e9cd3de19440e99557f5d1724285be17ae4f73275d7c46c37
products:
  - CRM Analytics
---

# Manage Prediction Jobs

The Einstein Prediction Service provides REST API endpoints to run bulk scoring jobs for a prediction. Bulk scoring jobs enable you to score predictions on multiple records at a time. For example, after deploying an updated model, use bulk scoring to refresh all prediction scores. You can also run bulk scoring on historical data to see how well your model performs. With bulk scoring, you can score all records, a segment of the records, or records that haven’t reached the terminal state.

Bulk scoring jobs are configured in Model Manager. To set up Bulk Scoring jobs, see [Score Records in Bulk](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_score.htm&type=5).

**note:** If the daily predictions limit is reached in your org, active scoring jobs are paused, then resumed the next day.

## Run a Bulk Scoring Job for a Prediction

```nolang
POST /smartdatadiscovery​/predict-jobs
```

POST Request Body

Use the Smart Data Discovery Job Predict Input to create your request body. In the request body, specify the prediction definition Id associated with the bulk scoring request job, along with a user-defined label, and optional filter settings.

```nolang
{
   "predictionDefinition":{ "id":"{{PREDICTION_DEFINITION_ID}}" },
   "label":"{{label}}",
   "useTerminalStateFilter" : false,
   "filters":{
      "filters":[
         {
            "fieldName":"Opportunity.Name",
            "values":[ "My Opportunity" ],
            "operator":"Equal"
         }
      ]
   }
}
```

You can retrieve a list of available prediction definition Ids using the following API request:

```nolang
GET ​/smartdatadiscovery​/predictiondefinitions
```

## Get Scoring Jobs

```nolang
GET smartdatadiscovery/predict-jobs
```
