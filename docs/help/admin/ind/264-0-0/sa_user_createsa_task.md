---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 616feb02e4b8d5ba1f2b7ed1cd1870110030b92e790dc6b8623e573c0a5e8726
title: Create a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_createsa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_createsa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c092bf1e4d9f38e89d4f68f2aa450a621bb13d569ec8c4a2bc83b275f0d11d4
description: Create a sales agreement to get a consolidated view of products, schedules, and associated metrics for long-term business transactions.
products:
  - Manufacturing
release: "264"
---
# Create a Sales Agreement

Create a sales agreement to get a consolidated view of products, schedules, and associated metrics for long-term business transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33125e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33125e69 ">To modify sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33125e69 ">Read and Edit permissions on Sales Agreement</td>

          </tr>
        </tbody>
      </table>

Ensure that your admin has added the relevant fields to the page layout for the Sales Agreement object.

1. From the App Launcher, find and select **Sales Agreements**.
2. Click **New**.
3. Enter a unique name for the sales agreement.
4. Search for an existing account or create an account.
5. Change the owner of the sales agreement to another existing user, if necessary.
    
    The current user is the default owner.
6. Select the status of the sales agreement.
    
    A sales agreement is always created in a Draft state.
7. For Start Date, select the date on which the sales agreement activates.
    
    After a sales agreement is approved, the agreement automatically activates when the agreement reaches the start date.
8. For Schedule Frequency, select the duration of a schedule in the sales agreement:
    
    | Option | Description |
    | --- | --- |
    | One-Time | The sales agreement consists of one schedule, and activates on the start date and expires on the end date. |
    | Weekly | The sales agreement consists of weekly schedules. The first schedule starts from the start date you selected, and the last schedule ends on the end date you selected. The weekly schedule consists of seven days and begins from the day of the start date, not the first day of the calendar week. The number of weeks depends on the schedule count. |
    | Monthly | The sales agreement consists of monthly schedules. The first schedule starts from the start date you selected, and the last schedule ends on the end date you selected. The number of months depends on the schedule count. |
    | Quarterly | The sales agreement consists of quarterly schedules. The first schedule starts from the start date you selected, and the last schedule ends on the end date you selected. The number of quarters depends on the schedule count. |
    | Yearly | The sales agreement consists of yearly schedules. The first schedule starts from the start date you selected, and the last schedule ends on the end date you selected. The number of years depends on the schedule count. |
9. For Schedule Count, enter the number of schedules for which you want the sales agreement to be active.
    
    Enter 1 if the schedule frequency is one-time. You can create up to 72 schedules. Contact Salesforce support if you want to increase the schedule count limit.
10. If the sales agreement has the One-Time schedule frequency, in the End Date field, enter the date on which the sales agreement expires.
    
    For all other schedule frequencies, irrespective of the date you enter, when you save your changes, the app calculates the end date based on the start date, schedule frequency, and schedule count you selected.
11. Select a contact related to the account, if necessary.
12. Search and select a price book.
    
    Depending on the price book you select, the products filter automatically when you add products to your sales agreement. This field is optional for product category-based sales agreements.
13. For Product Level, select the level of the products associated with the sales agreement.
    
    - Product
    - Category
    
    Use Category to create a sales agreement for multiple products that belong to the same product category.
14. To specify the planned quantities for products across different schedules when you add products to the sales agreement, select **User Specifies Planned Quantities**.
    
    Selecting the User Specifies Planned Quantities checkbox lets you specify the planned quantity for products in the sales agreement. To distribute the initial planned quantity across all schedules automatically, deselect the checkbox.
15. Enter a description, if necessary.
16. If needed, search and select a price adjustment schedule.
    
    A price adjustment schedule outlines the discounts or price adjustments that are applied to the guidance prices of products in the sales agreement. If you don’t select a price adjustment schedule, the default price adjustment schedule associated with the selected price book applies to the sales agreement.
17. If necessary, for Actuals Calculation Mode, select the mode of calculating the actual quantities of products for sales agreements.
    
    Your admin sets the default actuals calculation model in the Default Actuals Calculation Mode section of the Sales Agreement settings in Setup.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d33125e306-option">Option</th>

            <th style="vertical-align:bottom;text-align:left;" id="d33125e306-desc">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d33125e306-option" id="d33125e319">Manually using API upload</th>

            <td style="vertical-align:top;" headers="d33125e306-desc d33125e319">When the sales agreement activates, the actual quantities for products aren’t
              automatically recalculated and refreshed. You can upload changed values in bulk using
              API upload. The daily process recalculates sales agreement actual quantities at
              regular intervals based on the latest uploaded data available.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33125e306-option" id="d33125e328">Automatically from direct orders</th>

            <td style="vertical-align:top;" headers="d33125e306-desc d33125e328">When the sales agreement activates, the actual quantities for products are
              automatically recalculated based on all orders that reference this particular sales
              agreement.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33125e306-option" id="d33125e337">Automatically from orders through contracts</th>

            <td style="vertical-align:top;" headers="d33125e306-desc d33125e337">When the sales agreement activates, the actual quantities for products are
              automatically recalculated based on all orders that reference the contracts that are
              associated with this particular sales agreement.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d33125e306-option" id="d33125e346">Using a Data Processing Engine Definition</th>

            <td style="vertical-align:top;" headers="d33125e306-desc d33125e346">
              <p>Select
                this option to calculate actuals by modifying the data processing engine to suit
                your business needs.</p>
              <p>If active orders are associated with sales agreements, the actual quantities of
                products are derived and updated using a
                flow.</p>
            </td>

          </tr>
        </tbody></table>
18. If necessary, for Decimal Scale, enter the number of decimal places that are supported in the metrics for this sales agreement.
    
    Your admin sets the default decimal scale in the Default Decimal Scale section of the Sales Agreement settings in Setup.
19. If necessary, for Future Actuals Calculation Schedules, specify the number of future schedules for which you want to recalculate actuals.
    
    You can select up to 24 future schedules. For example, if you select the value 1, the upcoming schedule is included in the actuals calculation.

![A sales agreement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/254_mfg_sales_agreement.png)

Add products or categories to your sales agreement. Then, get your sales agreement approved. You can modify the name, description, and contact details for an approved, active, canceled, or expired sales agreement.

#### See Also

- [Manage Products and Categories in a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_addprod_task.htm&release=264.0.0&type=5 "Key account managers can add products or categories to a sales agreement based on the product level of the agreement. After you add products or categories to a sales agreement, you must get the agreement approved. You can also update the products or categories that you add to a draft sales agreement. When a new product line or product category is introduced, or an existing line is expanded to include more products, you can add more products or categories to an activated sales agreement.")
- [Approve a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_approvesa_task.htm&release=264.0.0&type=5 "After you create a sales agreement, you must get it approved before its start date, or it won’t be activated. You must also get a sales agreement approved when you update its terms. If your admin has set up an approval process for sales agreements, you must submit sales agreements for approval. If an approval process isn’t set up, you can self-approve sales agreements.")