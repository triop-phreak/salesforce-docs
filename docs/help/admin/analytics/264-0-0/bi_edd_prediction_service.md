---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d05f69039e11885e6be462d5ee57187060d60d5f4f47643a4ab83dc2eff13808
title: Get Predictions and Improvements with Einstein Prediction Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_prediction_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f521ccae4f16f26684be0ab9916d98dedf52e9e0dc06d1fbce03ae8b17a72050
description: The Einstein Prediction Service REST API enables you to programmatically run predictions, manage prediction definitions, and manage models. After deploying models with Einstein Discovery, use the Einstein Prediction Service REST API to embed your predictions into any website or application.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Predictions and Improvements with Einstein Prediction Service

The Einstein Prediction Service REST API enables you to programmatically run predictions, manage prediction definitions, and manage models. After deploying models with Einstein Discovery, use the Einstein Prediction Service REST API to embed your predictions into any website or application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123673e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123673e36 ">To run REST API commands on the Einstein Prediction Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123673e36 ">View Einstein Discovery Recommendations</td>

          </tr>
        </tbody>
      </table>

## Prepare To Use Einstein Prediction Service

- Take the [Einstein Prediction Service](https://trailhead.salesforce.com/en/content/learn/modules/einstein-prediction-service) Trailhead module.
- Deploy the model you want to use for predictions. For instructions, see [Deploy a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy.htm&release=264.0.0&type=5 "Deploy a model so that you can use it to make predictions and improvements.").
- Use your favorite REST client. You must have a external client app that handles Salesforce authentication for your REST client. To learn more, take the [External Client App Basics](https://trailhead.salesforce.com/content/learn/modules/external-client-app-basics) Trailhead module.

## Interact With Einstein Prediction Service

Learn how to access Einstein Discovery features programmatically using the [Einstein Discovery REST API Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-rest-sdd/guide/bi-rest-sdd-overview.html).

- Review REST API considerations and use cases in the [Examples](https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-rest-sdd-overview) section.
- Discover available API endpoints in the [Reference](https://developer.salesforce.com/docs/platform/einstein-discovery/references/einstein-discovery) section.