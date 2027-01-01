---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e71dc82cd5a5a063d20e7014669923bdbe08e5583ffb59355a26ec78794192
title: Create a Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_cbp_scenario_edit_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_cbp_scenario_edit_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a107eed37d7826d020096025c0c8671ee7f2df834410c7cf3818a5c8f57a37f2
description: Create a scenario in your customer business plan (CBP) from the promotion and KPI data of your active CBP. Exclude promotions from a scenario and observe the impact of KPI adjustments in the CBP.
products:
  - Consumer Goods
release: "264"
---
# Create a Scenario

Create a scenario in your customer business plan (CBP) from the promotion and KPI data of your active CBP. Exclude promotions from a scenario and observe the impact of KPI adjustments in the CBP.

### Required Editions

From the App Launcher, find and select **Sales Organization**. Select the Sales Organization associated with your CBPs. Under Customer Business Plan Settings, select **Enable Customer Business Plan Scenarios**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32894e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e75 ">To create a customer business plan scenario:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e75 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Customer Business Plan**.
2. Select the desired CBP for planning.
3. In the bottom-left of the page, click **Add Scenario**.
4. Enter a name for the scenario and click **Save**.
    
    The new scenario is a copy of the CBP and displays promotion and KPI data for the same time period.
5. In the new scenario, click the **Promotions** tab to view all the promotions applicable within the time frame of the CBP.
6. Choose which promotions you want to include or exclude, and then click **Save and Calculate**.
7. On the KPI tab, select the required Category, Product Levels, Focus, KPI set, and Layout. options.
8. To hide discontinued products from the customer business plan scenario, from the Availability drop down, select **Hide Dicontinued**.
    
    Hiding the discontinued products doesn't change the CBP calculations for the product hierarchy. For example, brand, category, and other hierarchy levels still consider the ‌discontinued products.
9. Modify the values of the Editable and Editable Calculated KPIs in the calculation grid to simulate different strategies and market conditions.
10. To compute and store the data for the account and the associated promotions in the scenario, click **Save and Calculate**.
    
    The changes to the KPIs are made to all scenarios and the active CBP.