---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8902b9849d4ee4b60bd8fe5d37df52407f9e13b70283452796646a9e023c7896
title: Considerations for Setting Up Einstein Opportunity Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_opportunity_scoring_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_opportunity_scoring_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bafe5dbfb84c0d4813c3d0d106d8876b82f058c23d39753b806df666b37651b
description: Before setting up Einstein Opportunity Scoring, consider these requirements, limitations, and nuances.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Considerations for Setting Up Einstein Opportunity Scoring

Before setting up Einstein Opportunity Scoring, consider these requirements, limitations, and nuances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to eligible customers for no extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_note.png)

Note Einstein Opportunity Scoring is available to users with a Sales Cloud Einstein license and eligible customers without a Sales Cloud Einstein license.

## Data Requirements and Access

- You must have at least 200 closed won opportunities in last 24 months, each with a lifespan of at least 2 days.
- You must have at least 200 closed lost opportunities in last 24 months, each with a lifespan of at least 2 days.
- For each opportunity, the change history records must have at least two records with open stages, not just those in closed stages. Opportunities with only the final closed stage, and no open stages in its history, prevent Einstein Opportunity Scoring from scoring these opportunities. It also prevents from training the scoring model, affecting all opportunities.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_note.png)
    
    Note If your org doesn’t have its own predictive scoring model, Einstein scores the open opportunities using the global model.
- Opportunity history shows an average of one update to each closed opportunity.
- Use the standard opportunity Stage field because it’s used to calculate win rates, and win rates are used to generate scores. If you change the names of the opportunity stage picklist values, make sure that the values are mapped to the correct stage type: Open, Closed/Won. or Closed/Lost.
- If your win rate is extremely high or low, your scores could be skewed. For example, if your win rate is above 90 percent, you could get a large number of opportunities with scores above 90. To avoid skewed scores, make sure that opportunities are set to the correct closed stage. (A win rate is calculated by dividing the last two years of closed-won opportunities by all closed opportunities from that same period.)

- If you don’t have enough opportunity data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough opportunity data, Einstein builds a scoring model with your data and uses the model with the better results.
- After you turn on Einstein Opportunity Scoring, it can take up to 48 hours to analyze your data, build a scoring model, and add scores to opportunities. You can check the status from the Einstein Opportunity Scoring setup page. If Einstein is still analyzing your data after 48 hours, turn off Einstein Opportunity Scoring and then turn it on again, or edit your settings.
- Depending on when you purchased Sales Cloud Einstein, Einstein Opportunity Scoring might be on by default. If it is, scores aren’t available for opportunities that are related to a person account. To get scores on those opportunities, turn off Einstein Opportunity Scoring and then turn it on again.
- If you don’t have any Sales Cloud Einstein licenses but your org meets specific requirements, all users with a Salesforce user license have access to scores on all opportunities. For information about your eligibility, contact Salesforce Customer Support.

## Reporting

- Opportunity scores are available in standard reporting and in custom report types. Model factors, which are used to build scoring models, are available in custom report types. For examples, see [Create Custom Report Types for Einstein Opportunity Scoring](https://help.salesforce.com/articleView?id=einstein_sales_opportunity_scoring_custom_report_types.htm&language=en_US).

## Field-Level Security

- For each opportunity score, Einstein shows the factors that have contributed most to the score. The contributing factors that sales reps see alongside opportunity scores are dependent on the reps’ field access. For example, reps who don’t have access to the Amount field don’t see factors that are based on amount. Keep in mind that factors include only field names, not field values. For example, the Amount keeps going up factor doesn’t shows amount values to any users.

## Lightning Experience and Salesforce Classic

- In Lightning Experience, we show Not Available when there’s no score. We show Hidden when a score isn’t available because the user has limited access to opportunity scores. In Salesforce Classic , we show a blank value when there’s no score _and_ when a score isn’t available due to limited user access. For details on why there’s no score, see [Understand How Einstein Scores Your Opportunities](https://help.salesforce.com/articleView?id=einstein_sales_opportunity_scoring_how_it_works.htm&language=en_US).
- In Lightning Experience, when you use the Opportunity Score field in any type of filtering, use null in the filter criteria (when non-numeric values are allowed) to include opportunities that Einstein hasn’t calculate a score for yet. Use \-1 in the filter criteria to include opportunities that don’t have scores because of limited access to opportunity scores. In Salesforce Classic, for the same scenarios use null in the filter criteria (when non-numeric values are allowed).

#### See Also

- [Enable Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_opportunity_scoring.htm&release=264.0.0&type=5 "Give your sales team access to scores that help them focus on the right deals. When you set up Einstein Opportunity Scoring, you choose whether to have Einstein consider all opportunity records and opportunity fields or only a subset. If Einstein Opportunity Scoring is on by default, make sure that scores appear where you want, such as your customized opportunity page layouts and public list views.")
- [Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring.htm&release=264.0.0&type=5 "Let artificial intelligence help you and your team focus on the right opportunities so you can close more deals. Each opportunity is given a score, from 1 to 99, which is available on opportunity records and list views. If you use forecasts in Salesforce, opportunity scores are also available on the forecasts page. Plus, use scores with reports, Process Builder, and workflows. Einstein Opportunity Scoring is available to users with or without a Sales Cloud Einstein license.")
- [Understand How Einstein Scores Your Opportunities](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring_how_it_works.htm&release=264.0.0&type=5 "Learn about the process Einstein uses to predict which opportunities are most likely to be won.")