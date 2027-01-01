---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 231c53e73677f5b29cdc7f50db01dc3332edaf51ca7f055eba161bf4848a72a0
title: Create an Insurance Surcharge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_surcharge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_surcharge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4433f70bf265df7e7435f6bbf3f55561230892af09c6209cec6bbb6b5a824f1
description: Create a surcharge record to define a tax or fee that you can apply to insurance products. Specify the surcharge type, calculation method, refundability, and proration settings.
products:
  - Insurance
release: "264"
---
# Create an Insurance Surcharge

Create a surcharge record to define a tax or fee that you can apply to insurance products. Specify the surcharge type, calculation method, refundability, and proration settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74509e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74509e38 ">To create surcharges:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74509e38 ">Manage Revenue Cloud</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Surcharges**.
2. Select **New**.
3. For **Surcharge Type**, select **Tax** or **Fee**.
    
    Tax refers to regulatory charges, such as state or municipal taxes. Fee refers to operational or administrative charges, such as registration or service fees.
4. Enter a name for the surcharge.
5. For **Calculation Type**, select the method for calculating the surcharge amount.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d74509e113-option" id="d74509e117">Amount</th><td style="vertical-align:top;" headers="d74509e113-desc d74509e117">A flat dollar value. Enter the value in the <strong class="uicontrol">Amount</strong> field.</td></tr><tr class=""><th style="vertical-align:top;" headers="d74509e113-option" id="d74509e129">Percentage</th><td style="vertical-align:top;" headers="d74509e113-desc d74509e129">A rate applied to the base premium. Enter the rate in the <strong class="uicontrol">Rate</strong> field.</td></tr><tr class=""><th style="vertical-align:top;" headers="d74509e113-option" id="d74509e141">Expression Set</th><td style="vertical-align:top;" headers="d74509e113-desc d74509e141">Complex logic defined in a pricing procedure. In the <strong class="uicontrol">Procedure</strong> field, select an expression set that has the Default Pricing usage type.</td></tr></tbody></table>
    
    Specify only the fields that match your calculation type. If you fill in fields that don't match the selected type, you see an error message.
6. Enter **Effective Start Date** and **Effective End Date** to define when the surcharge is active.
    
    The start date can't be after the end date.
7. Configure refundability and proration settings.
    
    - Select **Is Refundable** to refund the surcharge amount when a policy is canceled or the premium is reduced.
    - Select **Is Proration Allowed** to prorate the surcharge amount based on the effective and expiration dates.
8. Save the surcharge.

After you create the surcharge, assign it to one or more products. See [Assign and Configure a Surcharge for a Product](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_assign_configure_surcharge.htm&release=264.0.0&type=5 "Associate a surcharge with an insurance product and control when and how it's calculated. Set the sequence number to define calculation order, configure effective dates, and add rules that decide which quote line items the surcharge applies to.").