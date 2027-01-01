---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e6b7dfc219a3120571540419ba3bf517e5007341a96fbabf35663b64511221
title: Generate a Commission Estimate for an Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_user_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_user_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 218c0105f2e2aac366ee37877b7f1ce253a25730c12d77795f1f9a6c8e3029bf
description: Generate a commission estimate directly from an opportunity. You can access the Commission Estimator app if your Salesforce admin has installed the Spiff Commission Estimator managed package and assigned you the Commission Estimator User or Commission Estimator Admin permission set.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Generate a Commission Estimate for an Opportunity

Generate a commission estimate directly from an opportunity. You can access the Commission Estimator app if your Salesforce admin has installed the Spiff Commission Estimator managed package and assigned you the Commission Estimator User or Commission Estimator Admin permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26864e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26864e76 ">To generate a commission for an opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26864e76 ">(Salesforce) Commission Estimator User or Commission Estimator Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create an opportunity.
    
    Some commissions depend on certain field values, such as the opportunity type or contract length. See [Opportunity Fields](https://help.salesforce.com/s/articleView?id=sales.opp_fields.htm&type=5&language=en_US).
    
    The Commission Estimator app opens in the opportunity's right panel.
    
    ![The Commission Estimator app on an opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_oppty.png)
2. Add products to the opportunity.
    1. In the Commission Estimator app, click **Products** and select **Add Products**.
        
        ![Add products to the opportunity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_oppty_products.png)
    2. Select the product lines that apply to the opportunity, and then click **Next**.
    3. If necessary, edit the selected products, and make sure that each product has a quantity.
    4. Save your changes.

![Commission estimate for an opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_user_oppty_estimate.png)

After you generate a commission estimate, editing the opportunity refreshes the estimate, so you can update the estimate for adjustments made to the opportunity during the sales cycle.

#### See Also

- [Components of the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_components.htm&release=264.0.0&type=5 "The Commission Estimator app includes a breakdown of the estimated commission according to Salesforce Spiff payout rules. The estimator also shows a bar graph of the quota attainment progress.")