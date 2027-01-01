---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ebbc9dfb9c69372d3f1dd40a5e700f716e5b0aa20112bb46d72d4654fe965c5
title: Customize Page Layouts for Sales Agreement Foundations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_pagelay_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_pagelay_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55686acf151a7c3f2bd77ab9f6a6827b9ec03fee7ecd8dea3130dbee65b349be
description: Give users the visibility into key information about sales agreements and help them submit sales agreements for approval by customizing the Sales Agreement and Sales Agreement Product record pages. A page layout controls the placement and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on an object record page. The page layout also determines which fields are visible, read only, and required.
products:
  - Manufacturing
release: "264"
---
# Customize Page Layouts for Sales Agreement Foundations

Give users the visibility into key information about sales agreements and help them submit sales agreements for approval by customizing the Sales Agreement and Sales Agreement Product record pages. A page layout controls the placement and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on an object record page. The page layout also determines which fields are visible, read only, and required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66309e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66309e72 ">To modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66309e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note While some fields are added to the page layouts by default, you may need to add other fields based on the implementation of Sales Agreements in your org. If you use an older implementation of Sales Agreements and want use decimal-supporting metrics in sales agreements, you must add the decimal-supporting metrics to the page layouts.

Add these required fields to the Sales Agreement page layout: Name, Status, Owner, Start Date, Schedule Frequency, Schedule Count, Account, Owner, Product Level, and Price Book. To help key account managers choose whether they directly specify planned quantities for products or get them autopopulated across all schedules, add the User Specifies Planned Quantity to the page layout. If needed, add the Actuals Calculations Mode and Decimal Scale fields to the page layout.

Add the Name and Sales Agreement Category fields to the Sales Agreement Product page layout. To help key account managers specify quantities in decimals, add the Quantity in Decimals field and the required decimal-supporting metric fields to the page layout. To help key account managers specify the display names for products that appear in the sales agreement table, add the Display Name field to the page layout.

Add the Name and Sales Agreement Product fields to the Sales Agreement Product Schedule page layout. Add the required metric fields to the page layout.

1. Add the relevant fields, related lists, and buttons to a page layout for the Sales Agreement object.
    1. From the object management settings for Sales Agreements, go to Page Layouts.
    2. Edit a Sales Agreement page layout.
    3. Drag the required fields from the palette to the Sales Agreement Detail section on the page.
    4. To help key account managers submit sales agreements for approval, drag the Submit for Approval button from the Mobile & Lighting Actions section of the palette onto the Standard Buttons section on the page.
    5. To help key account managers easily convert sales agreements to quotes, drag the Convert Sales Agreement to Quote action from the Mobile & Lighting Actions section of the palette onto the Standard Buttons section on the page.
    6. Drag these related lists from the palette to the Related Lists section on the page: Sales Agreement Products, Sales Agreement History, Orders, and Contracts.
    7. Save your changes.
2. Add the relevant fields to a page layout for the Sales Agreement Product object.
    1. From the object management settings for Sales Agreement Products, go to Page Layouts.
    2. Edit a Sales Agreement Product page layout.
    3. Drag the required fields from the pallet to the Sales Agreement Product Detail section on the page.
    4. If needed, drag the Sales Agreement Product Schedule related list to the Related List section.
    5. Save your changes.
3. Add the relevant fields to a page layout for the Sales Agreement Product Schedule object.
    1. From the object management settings for Sales Agreement Product Schedules, go to Page Layouts.
    2. Edit a Sales Agreement Product Schedule page layout.
    3. Drag the required fields from the pallet to the Sales Agreement Product Schedule Detail section on the page.
    4. Save your changes.

Add the Sales Agreement related list to the page layout of the Account, Order, and Contract objects.