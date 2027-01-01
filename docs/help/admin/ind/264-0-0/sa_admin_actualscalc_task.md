---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62ae14c78ae8cfc6901aae31d5f03b5e67e815a1c3c12cabd1cf8433722154d1
title: Choose How Sales Agreement Actuals Are Calculated By Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_actualscalc_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_actualscalc_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e49e1dce151508b323686ec5b2c86d8ce5c17b7f3da5c5ff406f09483f841fbc
description: Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.
products:
  - Manufacturing
release: "264"
---
# Choose How Sales Agreement Actuals Are Calculated By Default

Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48834e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48834e72 ">To choose the actuals calculation mode for all sales agreements in an org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48834e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48834e72 ">To edit actual quantities for past schedules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48834e72 ">Edit Actual Quantity of Sales Agreements Products</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Sales Agreements, and then select **Sales Agreements**.
2. In the Default Actuals Calculation Mode section, select one of these options. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d48834e120-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d48834e120-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d48834e120-option" id="d48834e131">Manually using API upload</th>

            <td style="vertical-align:top;" headers="d48834e120-desc d48834e131">If you use an external system to manage your orders and contracts, you can
              upload the updated quantities in bulk at regular intervals by using an integration
              method. The application picks up these updates when the daily scheduled job runs in
              your Salesforce org. This job updates the relevant information in sales
              agreements.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d48834e120-option" id="d48834e140">Automatically from direct orders</th>

            <td style="vertical-align:top;" headers="d48834e120-desc d48834e140">If active orders are associated with sales agreements, the actual quantities of
              products are automatically derived and updated. The updates are based on the orders
              that apply to a specific schedule. Select this option if there are no orders
              associated with contracts.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d48834e120-option" id="d48834e149">Automatically from orders through contracts</th>

            <td style="vertical-align:top;" headers="d48834e120-desc d48834e149">If active orders are associated with sales agreements, the actual quantities of
              products are automatically derived and updated. The updates are based on the orders
              that apply to a specific schedule. Select this option if there are orders associated
              with contracts.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d48834e120-option" id="d48834e158">Using a Data Processing Engine Definition</th>

            <td style="vertical-align:top;" headers="d48834e120-desc d48834e158">
              <p>Select this option to calculate actuals by modifying the data processing engine to
                suit your business needs.</p>
              <p>If active orders are associated with sales agreements, the actual quantities of
                products are derived and updated using a flow.</p>
            </td>

          </tr>
        </tbody></table>
    
    Use Orders when linked Salesforce orders are the source of actuals. Use Manual when an external system, such as an ERP, supplies the actual quantities and amounts, or when you need custom calculation logic.
    
    All sales agreements inherit the actuals calculation option at the time of their creation. If you change the actuals calculation option, the change applies only to the sales agreements created after that point.

To help users change the actuals calculation mode for individual sales agreements, give them Edit permission to the Actuals Calculation field on the Sales Agreement object.

#### See Also

- [Manage Sales Agreements Actuals](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_parent.htm&release=264.0.0&type=5 "With sales agreements, sales teams can track the actual revenue and quantity values, or actuals, from fulfilled orders. Sales teams can compare actuals with planned revenue and quantity values to track customer compliance with sales agreements.")
- [Recalculate Actuals for Sales Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_manualrecalculate_task.htm&release=264.0.0&type=5 "Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.")
- [How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5 "A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.")