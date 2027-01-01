---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09abca801b6734db9cbdcfc8ae187efc30d2c42e273815750fc70dc84aa1633b
title: Add Spots to a Spot Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_linear_spot_calendar_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_spot_calendar_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 553facb48db371d03e8d4f33b1667d1b9b34ef185e93f8ededca2d689c3423ec
description: Use the spot calendar to define the exact timing and distribution of ad spots across TV and radio inventories. By interacting directly with the calendar grid, planners can select specific dates and assign spot frequencies. Spot calendar helps media planners to make sure that ad requirements align perfectly with available programming schedules.
products:
  - Media
release: "264"
---
# Add Spots to a Spot Calendar

Use the spot calendar to define the exact timing and distribution of ad spots across TV and radio inventories. By interacting directly with the calendar grid, planners can select specific dates and assign spot frequencies. Spot calendar helps media planners to make sure that ad requirements align perfectly with available programming schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102567e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102567e60 ">To add spots to the spot calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102567e60 ">
              <p style="margin-bottom:0;">Media Cloud Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Media Plans**.
2. Open the media plan for which you want to add a spot to. You can add spots only to the linear media products in a media plan.
3. From the quick action drop-down, click **Spot Calendar**.
4. Select the media type from the drop-down. You can view a list of products for the media type that you've selected.
5. In the calendar grid cell under the specific date, enter the number of spots that you want to add. The cells for the passed dates are unavailable.
6. To add multiple slots in bulk:
    1. Click **Download CSV Template**, and save the template on your local.
    2. Open the template, and enter the slots as required. Make sure that you enter Yes in the **Marked for Upload** column. Save your changes.
    3. In the Spot Calendar page, click **Upload CSV File**. Select the file, and click **Done**. Verify the status of the upload in the notifications panel.