---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26dbc9d4eb8135303545d82c3e6093bc9a8eb84f75303f52f6b01a2aa53854ab
title: Sample Apex Code for Renewal Insight Override
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_sample_apex_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_sample_apex_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55eea3e477c3f23918fa29da7e46e163542b57c01ddee60bbea4bb95d926e00e
description: This sample overrides the built-in calculation for the Quantity Update revenue insight, which recommends a quantity for a renewal upsell. Modify the calculation logic in computeInsights to suit your own business rules.
products:
  - Revenue Cloud
release: "264"
---
# Sample Apex Code for Renewal Insight Override

This sample overrides the built-in calculation for the Quantity Update revenue insight, which recommends a quantity for a renewal upsell. Modify the calculation logic in computeInsights to suit your own business rules.

 
| Parameter | Description |
| --- | --- |
| Interface to implement | `RevInsight.RevenueInsightProvider` |
| Input | `RevenueInsightProviderRequest` |
| Output | `RevenueInsightProviderResult` |

**Method Signature**

```

 /**
   * Sample org implementation of the reserved Revenue Insight provider interface.
   * Overrides the built-in QUANTITY_UPDATE calculation with the org's own logic.
   */
  global with sharing class AcmeQuantityInsightProvider implements RevInsight.RevenueInsightProvider {


      global String getInsightType() {
          return 'QuantityUpdate';
      }


      global RevInsight.RevenueInsightProviderResult computeInsights(
              RevInsight.RevenueInsightProviderRequest request) {


          RevInsight.RevenueInsightProviderResult result = new RevInsight.RevenueInsightProviderResult();
          result.outcomes = new List<RevInsight.RevenueInsightLineItemOutcome>();


          if (request == null || request.lineItems == null) {
              return result;
          }


          for (RevInsight.RevenueInsightLineItemInput item : request.lineItems) {
              RevInsight.RevenueInsightLineItemOutcome outcome =
                      new RevInsight.RevenueInsightLineItemOutcome();
              outcome.quoteLineItemId = item.quoteLineItemId;
              outcome.currentQuantity = item.currentQuantity;


              if (item.currentQuantity == null) {
                  // No basis to compute -> SKIPPED with an audit note (reasoning).
                  outcome.status = 'SKIPPED';
                  outcome.reasoning = 'no_current_quantity';
              } else if ('Renew'.equalsIgnoreCase(item.quoteActionType)) {
                  // Simple 20% renewal upsell, rounded up.
                  outcome.status = 'APPLIED';
                  outcome.recommendedQuantity =
                          (item.currentQuantity * 1.20).round(System.RoundingMode.CEILING);
                  outcome.reasoning = 'renewal_upsell_20pct';
              } else {
                  outcome.status = 'SKIPPED';
                  outcome.reasoning = 'unsupported_action(' + item.quoteActionType + ')';
              }


              result.outcomes.add(outcome);
          }
          return result;
      }
  }
```