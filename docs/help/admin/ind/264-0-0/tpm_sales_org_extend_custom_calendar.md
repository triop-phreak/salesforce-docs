---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ddfc6bbb16df1147547bac27efb044df2c78048030b9ec2d728a7fdd1578529
title: Extend a Custom Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_sales_org_extend_custom_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_extend_custom_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f55b184b69486cac916025e9094a9b8e422b03082f6afe796a4bdf7239ae3342
description: To use a custom calendar beyond the dates added during calendar creation, extend the calendar. Create the custom periods before extending the calendar.
products:
  - Consumer Goods
release: "264"
---
# Extend a Custom Calendar

To use a custom calendar beyond the dates added during calendar creation, extend the calendar. Create the custom periods before extending the calendar.

### Required Editions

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29285e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29285e66 ">To extend a custom calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29285e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open **Sales Organization**.
2. Select the sales organization that you want to extend the custom calendar for.
3. Create additional custom periods for your custom calendar.
    
    You can create up to 70 custom weeks, 20 custom months, and 5 custom quarters per year. Each custom month can belong to only one custom quarter.
    
    1. Click **New Custom Period**.
    2. Select the start and end date for the custom period.
    3. Select week, month, or quarter as the custom period type.
    4. Enter an ID and select the business year that the custom period belongs to.
    5. Enter a description.
        
        You can enter descriptions for any language configured in the sales organization.
    6. Save your changes.
        
        Repeat the previous steps to create additional custom periods for your custom calendar.
4. From the App Launcher, find and select **SF Data Sync**.
5. Sync the custom periods with the Consumer Goods Cloud Processing Services.
6. Validate your custom calendar.
    1. In the App Launcher, find and select **Custom Calendars**.
    2. Select the custom calendar.
    3. To verify if the calendar is valid, click **Show Status**.
7. Extend the custom calendar.
    1. From the App Launcher, find and open **Sales Organization**.
    2. Select the sales organization that you created the custom calendar for.
    3. Click **Extend Custom Calendar**, and then click **Confirm**.
    4. Select the custom calendar, and click **Confirm**.
        
        The system validates the custom periods. If the validation is successful, the periods are generated in processing services.