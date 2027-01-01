---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15f937c89fc5f81452872c52e6ab3359d7211d9ec810a608f3db61441469732a
title: Generate Pay Now Links for Business Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_generate_pay_now_payment_links_for_business_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_generate_pay_now_payment_links_for_business_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88e10d0b55ab136d72bc2dc68f6c2c65e1c0c1da66ac4eb302c5c0a8c7d4fb4f
description: Collect invoice payments against the correct business account by generating Pay Now links. Your customers pay as a guest with their preferred payment method and can save it for future use.
products:
  - Revenue Cloud
release: "264"
---
# Generate Pay Now Links for Business Accounts

Collect invoice payments against the correct business account by generating Pay Now links. Your customers pay as a guest with their preferred payment method and can save it for future use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120285e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120285e75 ">To generate Pay Now payments links and associate payments with business
              accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120285e75 ">Payment Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Stores**.
2. [Set up a new Pay Now store](https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup.htm&type=5&language=en_US) or select an existing one.
3. Click **Settings**, and select **Store**.
4. Click **Buyer Access.**.
5. Turn off Self-Registration.
6. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
7. Click **Generate Payment Link**.
8. Click **Save As New Flow** and name the flow Generate Payment Link V2.
9. In the With Products or Predefined Amount Link Type? Decision element, , delete the **With Products** outcome and all its elements one by one. To select and delete multiple elements at after, switch to Free-Form layout, click **Drag to select**, select the elements, and press **Delete**. Delete the With Products outcome only if your org does not have a Salesforce Commerce license.
    
    ![Auto-Layout dropdown menu with Free-Form option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_flow_builder_free_form_layout.png)
    
    Delete the With Products outcome only if your org doesn’t have a Salesforce Commerce license.
10. In the Predefined Amount branch, click the **Predefined Amount Payment Link** Create Records element.
    
    ![Create Records panel with Account ID and Is Business Account Payment fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_flow_builder_predefined_amount_payment_link.png)
11. In the Set Field Values for the Payment Link panel, click **Add Field** and add these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Account ID | The business account ID from your data source |
    | Is Business Account Payment | True |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note To set the Account ID value dynamically, use a Get Records element in the flow to get the business account ID from your data source. For example, if you’re running this flow from an invoice record page, get the account ID from the invoice record and pass it to this field.
12. In the Toolbox, expand the Formulas section and delete the **Single\_Use\_Or\_Multi\_Use** formula to avoid an activation error.
    
    ![Toolbox Formulas section with Single\_Use\_Or\_Multi\_Use formula highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_flow_builder_toolbox_formulas.png)
13. Save and activate the flow.
    
    ![Activated Generate Payment Link V2 flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_flow_builder_generate_payment_link_v2_activated.png)

When your customer completes the payment, they can select **Save this payment method for future use** to save the payment method to the business account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To run the flow and generate a payment link, see [Generate a Pay Now Payment Link](https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&type=5&language=en_US). To add the Generate Payment Link V2 flow as an action button on a record page so that you can generate payment links directly from any record, see [Add a Payment Link to a Salesforce Record](https://help.salesforce.com/s/articleView?id=commerce.pay_now_app_integration.htm&type=5&language=en_US).