---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fd6a2983712ca8c5d1546426a7f5d00bb21518df5830ba6372169d43b895dfc
title: Run My Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_runmyday_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 124b3a7969fdab3870a2f62fd0f83b160a4b49c5265f2be4f8f15e883ed83c77
description: Give financial advisors a home page that shows their daily meetings, prioritized alerts organized by category, and actions they can take directly from the page.
products:
  - Financial Services
release: "264"
---
# Run My Day

Give financial advisors a home page that shows their daily meetings, prioritized alerts organized by category, and actions they can take directly from the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

Run My Day shows advisors their prioritized alerts alongside today's meetings. Admins create Run My Day definitions that control which insight groups, cards, and actions appear for advisors.

Admins add these components to a Lightning home page:

- **Run My Day Greeting**: A time-based greeting followed by a daily update summary, such as "Here are your daily updates: {x} meetings and {y} alerts that impact your clients."
- **Run My Day**: A three-column view organized into groups, insight cards, and individual alerts. Each group shows urgency indicators.

## Insight Groups and Cards

Run My Day includes these groups and insight cards. Admins can configure definitions with different groups and cards to meet their business needs.

 
| Group | Example Insight Cards |
| --- | --- |
| Retain | Clients at Risk of Attrition, Top Tier Contact Gap, Upcoming Birthday, Negative Sentiment Detected |
| Grow | New Referral, Aging Referral Follow-Up, Household Expansion Opportunity |
| Service | Aging Service Cases, Upcoming and Overdue Tasks |
| Comply | KYC Expiring Soon, Missing Risk Profile |

## Actions

Advisors can act on alerts directly from Run My Day. Available actions depend on the insight card and the admin's definition. Actions use prompt templates or quick actions. Common actions include:

- Draft Email
- Draft Call Talking Points
- Snooze
- Dismiss

Admins control which insight cards are snoozable and dismissible. All actions are logged.

- **[Set Up Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_setup.htm&release=264.0.0&type=5)**  
    Assign permissions, install the required data kit, create a Run My Day definition, and add the Run My Day components to a Lightning home page.
- **[Configure Run My Day Insight Cards](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_configure_insights.htm&release=264.0.0&type=5)**  
    Add groups, insight cards, and actions to a Run My Day definition to control which prioritized alerts advisors see and what actions they can take.
- **[Use Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_navigate.htm&release=264.0.0&type=5)**  
    View prioritized daily alerts and take action from Run My Day.