---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 573d775ce47dc2efa230b6eab87d97e5e427999745e3e4a778cb8abebb3237d0
title: Override Revenue Insight Calculations with Custom Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_override_insight_calc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_override_insight_calc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4270b432671e733d643c5e020519fb782286b9f782cf413cd7cc46567d808f
description: Revenue Insights recommend changes to quote lines, such as an updated quantity for a renewal upsell, using built-in calculation logic. Implement the reserved Revenue Insight provider interface in Apex to replace that logic with your own business rules.
products:
  - Revenue Cloud
release: "264"
---
# Override Revenue Insight Calculations with Custom Apex

Revenue Insights recommend changes to quote lines, such as an updated quantity for a renewal upsell, using built-in calculation logic. Implement the reserved Revenue Insight provider interface in Apex to replace that logic with your own business rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

To apply your own business rules instead, implement the reserved Revenue Insight provider interface in an Apex class. After you save your class, Salesforce calls it instead of the built-in logic for the revenue insight type that your class handles.

1. From the Setup menu, choose **Developer Console.**
2. From the Developer Console, click **File | New | Apex Class**.
3. Enter a name for your class and click **OK.**
4. Paste in your implementation of the `RevInsight.RevenueInsightProvider` interface. Use the sample Apex code as a starting point.
5. Modify the sample logic to apply your own business rules for the revenue insight type that your class handles.
6. Save your class.

- **[Sample Apex Code for Renewal Insight Override](https://help.salesforce.com/s/articleView?id=ind.rev_agent_sample_apex_code.htm&release=264.0.0&type=5)**  
    This sample overrides the built-in calculation for the Quantity Update revenue insight, which recommends a quantity for a renewal upsell. Modify the calculation logic in computeInsights to suit your own business rules.