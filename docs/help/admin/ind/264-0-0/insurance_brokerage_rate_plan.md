---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32f0c16bd174bf809b9b7e946c5e179dfe354a95f1ceaf3cd2f2b54656d9a39b
title: Insurance Rate Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_rate_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a078ff6fc0d2b37f7de05b82c0f874344d849eea4440e56a81de0859f82c3906
description: Rate plans represent the cost of the insurance policy for the client and are typically described in terms of premium or fees. However, in some scenarios, they are described in terms of fully insured equivalent premium.
products:
  - Insurance
release: "264"
---
# Insurance Rate Plan

Rate plans represent the cost of the insurance policy for the client and are typically described in terms of premium or fees. However, in some scenarios, they are described in terms of fully insured equivalent premium.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

Watch this video to see how to set up rate plans that represent the cost of an insurance policy for your clients in terms of premium, fees, or fully insured equivalent premium.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Set Up Rate Plans](https://salesforce.vidyard.com/watch/dAcvDddQTJ6T3Ae5MThK7y).

Rates can be categorized by tiers which is a further breakdown of the type of coverage that is being purchased. For example, a tier can include only an employee, or an employee and their spouse, or an employee, their spouse, and their kids. Each tier typically has a different rate amount and enrollment counts associated with it, which are inputs to the overall premium, fee, or fully insured equivalent calculation. For more information on how cost is calculated, see [Cost Calculation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_cost_calculation.htm).

- **[Rate Plan Types](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_types.htm&release=264.0.0&type=5)**  
    Rate plans typically fall into specific types that determine premium calculations.
- **[Set Up Your Org to Support Rate Plans](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_org.htm&release=264.0.0&type=5)**  
    Configure your Salesforce org to make Rate Plans available to your users.
- **[Manage Rate Plans](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_manage.htm&release=264.0.0&type=5)**  
    Create a rate plan on the policy record and edit rate plan line items as needed.
- **[Calculate and View Expected Revenue](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_expected_revenue.htm&release=264.0.0&type=5)**  
    You can calculate and view expected revenue at rate plan, policy, and coverage levels.