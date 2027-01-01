---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2024d63693d631b1c90f6db5f096404bf268580dd4013f68a055a4c52e990a
title: Data Requirements for Sales Cloud Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_data_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_data_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac61eb4f702b8b3d41d5a74e09d137ac0c88e0ba72d263829858c24a05ad64c3
description: To generate the most reliable intelligence, you must meet the data requirements for each Sales Cloud Einstein feature.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Data Requirements for Sales Cloud Einstein

To generate the most reliable intelligence, you must meet the data requirements for each Sales Cloud Einstein feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

## Einstein Automated Contacts

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_important.png)

Important Feature is scheduled for retirement on February 15, 2025. See [Einstein Automated Contacts Retirement](https://help.salesforce.com/s/articleView?id=001790617&type=1&language=en_US).

- You must have at least 30 business accounts.
- If you use person accounts, at least 50 percent of accounts must be business accounts.

## Einstein Activity Capture

- You must have at least 30 accounts, contacts, leads, or opportunities.

## Einstein Lead Scoring

These requirements apply to each segment of leads that you create during setup, including the All Leads (Default) segment.

- At least 1,000 leads must be created in the last 200 days.
- Of the leads created in the last 200 days, at least 120 must be converted to an account and contact.
- (Optional) Of the leads created in the last 6 months (180 days), at least 120 must be converted to an account and contact with an opportunity created at the conversion time.

When you score all leads together without creating segments, and you don’t have enough lead conversion data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough lead data, Einstein builds a scoring model with your data and uses the model with the better results.

## Einstein Opportunity Scoring

- You must have at least 200 closed won opportunities in the last 24 months, each with a lifespan of at least 2 days.
- You must have at least 200 closed lost opportunities in the last 24 months, each with a lifespan of at least 2 days.
- Opportunity history shows an average of one update to each closed opportunity.
- Use the standard opportunity Stage field because it’s used to calculate win rates, and win rates are used to generate scores. If you change the names of the opportunity stage picklist values, make sure that the values are mapped to the correct stage type: Open, Closed/Won, or Closed/Lost.
- If your win rate is extremely high or low, your scores could be skewed. For example, if your win rate is higher than 90 percent, you could get a large number of opportunities with scores higher than 90. To avoid skewed scores, make sure that opportunities are set to the correct closed stage. (A win rate is calculated by dividing the last two years of closed-won opportunities by all closed opportunities from that same period.)

If you don’t have enough opportunity data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough opportunity data, Einstein builds a scoring model with your data and uses the model with the better results.

## Einstein Forecasting

- Salesforce Forecasting must be enabled.
- You must work with opportunities in Salesforce for at least 12 months. Specifically, the opportunity history must show at least one update in each of the past 12 months.
- You must use a standard fiscal year. Standard fiscal years follow the Gregorian calendar, but can start on the first day of any month of the year.
- Forecasts must be measured by opportunity revenue. Predictions are generated for only the oldest activated opportunity revenue forecast type.
- Your forecast hierarchy must include at least one forecasting-enabled user who reports to a forecast manager.
- The Amount field should be populated in at least 80 percent of open opportunities.

#### See Also

- [Considerations for Setting Up Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_considerations.htm&release=264.0.0&type=5 "Before setting up Sales Cloud Einstein, consider these requirements, limitations, and nuances for each feature.")