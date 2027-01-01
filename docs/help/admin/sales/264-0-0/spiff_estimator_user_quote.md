---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 701671d733a30a46dcbb94592ee89fd1ee83d3e2d12be835e1a1236016382006
title: Generate a Commission Estimate for a Quote in Salesforce CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_user_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_user_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23087feb35589ab54a65f5735bae0328ff49dcd7a502895a8b3b75538c4674b7
description: Generate a commission estimate directly from a quote record in Salesforce CPQ. You can access the Commission Estimator app if your Salesforce admin has installed the Spiff Commission Estimator managed package and assigned you the Commission Estimator User or Commission Estimator Admin permission set.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Generate a Commission Estimate for a Quote in Salesforce CPQ

Generate a commission estimate directly from a quote record in Salesforce CPQ. You can access the Commission Estimator app if your Salesforce admin has installed the Spiff Commission Estimator managed package and assigned you the Commission Estimator User or Commission Estimator Admin permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48391e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48391e76 ">To generate a commission for a quote:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48391e76 ">(Salesforce) Commission Estimator User or Commission Estimator Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Select a quote that you want to estimate a commission for.
    
    - Create a quote directly from an opportunity in Salesforce CPQ.
    - Create a standalone quote from the Quotes tab.
    - Select a quote from the list.
    
    The Commission Estimator app opens in the quote's right panel.
    
    ![The Commission Estimator app on a quote](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_quote.png)
2. Add quote lines.
    1. In the quote record, click **Edit Lines**.
    2. Select the quote lines from the product categories that apply to the quote, and then click **Select**.
        
        ![Select the quote lines to add to the commission estimate.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_quote_lines.png)
    3. In the quote line editor, make any additional edits to the quote lines, including quantities, discounts, and subscription term.
    4. Click **Quick Save**.
3. To generate the commission estimate for the quote, click **Estimate Commission**. If a Quick Save reminder is displayed, click **Continue**.

![Commission estimate for a quote](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_quote_estimate.png)

Access the Commission Estimator at any time from the Quote page.

![Access the commission estimate from a quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_quote_access.png)

#### See Also

- [Components of the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_components.htm&release=264.0.0&type=5 "The Commission Estimator app includes a breakdown of the estimated commission according to Salesforce Spiff payout rules. The estimator also shows a bar graph of the quota attainment progress.")
- [Getting Started with Salesforce CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_get_started.htm&type=5&language=en_US)