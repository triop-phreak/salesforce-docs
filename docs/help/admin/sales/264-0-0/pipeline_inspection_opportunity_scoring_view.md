---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1851bedd61017e3062704b960875a6441317dcf3b0797a3c0ba112e7cd4381f
title: View Opportunity Score in Pipeline Inspection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55e08bd5b539d3237e9c4b42d2808a95d03db5078bb335a8ecf5dd1ad08a6ba8
description: Use the Opportunity Score column to quickly identify healthy-, caution-, and at-risk-likelihood deals in your pipeline. Sort and scan score categories so you can focus coaching and follow-up on the deals that need attention first.
products:
  - Sales Cloud
release: "264"
---
# View Opportunity Score in Pipeline Inspection

Use the Opportunity Score column to quickly identify healthy-, caution-, and at-risk-likelihood deals in your pipeline. Sort and scan score categories so you can focus coaching and follow-up on the deals that need attention first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15579e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15579e61 ">To view Opportunity Score in Pipeline Inspection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15579e61 ">Pipeline Inspection User permissions</td>

          </tr>
        </tbody>
      </table>

Ask your Salesforce admin to turn on Opportunity Score and add the Opportunity Score column to the Pipeline Inspection views that you use.

Opportunity Score shows how likely an open opportunity is to close as won, using Healthy, Caution, and At Risk categories. Use the categories to prioritize your pipeline reviews. If your org previously showed older tiered Einstein opportunity scores, Opportunity Score replaces that experience with these categories and richer factor details.

You can view opportunity score the same way on the Pipeline Forecasting page.

1. On the Opportunities tab, click **Pipeline Inspection**.
2. In the opportunity list, find the **Opportunity Score** column.
    
    If you don’t see the column, add it to your view, or ask your Salesforce admin to make it available.
3. Review each opportunity’s score category.
    
    - **Healthy**: The deal looks more likely to close won.
    - **Caution**: The deal has mixed signals. Dig in before you commit.
    - **At Risk**: The deal looks at risk or less likely to close won.
4. Sort or filter your view so Healthy, Caution, or At Risk deals appear together when you run pipeline or forecast reviews.