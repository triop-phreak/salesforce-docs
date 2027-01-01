---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7323dcfde9b6d710938cee1e5aa32c78027aac7ca2530d5c5cb0afb3027f16fa
title: Set Up the Home Health Budget Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_budget_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8a54c4bf1df73dbf7cf4662e007ebc1ecb871f2e2700ee2a22e38705560fea2
description: Place the Home Health Budget Lightning component on the Person Account record page. Care coordinators can then review the quotes and benefits, calculate the final budget, and send the budget document for patient approval.
products:
  - Health
release: "264"
---
# Set Up the Home Health Budget Component

Place the Home Health Budget Lightning component on the Person Account record page. Care coordinators can then review the quotes and benefits, calculate the final budget, and send the budget document for patient approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128268e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128268e66 ">To update pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128268e66 ">
              <p>Health Cloud Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If your home healthcare agency supports additional benefits and quotes for patients from invoices or other expenses, make sure that you set up the required custom flows before you begin to set up the component.

1. On a person account record, from the Setup menu, select **Edit Page**.
2. Place the Home Health Budget component at an appropriate spot.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip We recommend that you create a tab to place this component on.
3. If your home healthcare agency supports additional benefits and quotes for patients from invoices or other expenses, complete these steps.
    1. Select **Show the Get Additional Benefits button** and **Show the Get Additional Quotes button**.
    2. Enter the API name of the custom flow that you created for additional benefits. If the custom flow is a screen flow, select **Get additional benefits using a screen flow**.
    3. Enter the API name of the custom flow that you created for additional quotes. If the custom flow is a screen flow, select **Get additional quotes using a screen flow**.
4. Save your changes.
5. Click **Activation**.
6. Set the person account record page as the default page for the Home Health app.
    1. Click **App Default**, and click **Assign as App Default**.
    2. Select **Home Health**, and click **Next**.
    3. Select **Desktop**, and click **Next**.
7. Save your changes.

#### See Also

- [_Salesforce Help_: Set Up Custom Objects for Additional Benefits and Quotes](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_budget_objects.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up a Custom Flow to Handle Additional Benefits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_benefit_flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up a Custom Flow to Handle Additional Quotes](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_quote_flow.htm&type=5&language=en_US)