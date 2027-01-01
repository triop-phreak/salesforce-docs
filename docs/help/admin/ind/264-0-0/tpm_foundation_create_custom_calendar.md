---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65fecf3d8dc5dd8f77555d43e641ef841495908e41cb15df5f4b145dec74593c
title: Create a Custom Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_create_custom_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_custom_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bde7e44a0c0f204411c9e5e8f40acb423e21764351bf77f10e22f56859107d4b
description: For better accuracy and consistency in financial reporting and analysis, create custom calendars with tailored weeks, months, or quarters.
products:
  - Consumer Goods
release: "264"
---
# Create a Custom Calendar

For better accuracy and consistency in financial reporting and analysis, create custom calendars with tailored weeks, months, or quarters.

### Required Editions

In addition to the business year, you can create custom calendars for a more tailored calendar setup, such as the 4-4-5 calendar. Segment your custom calendar into custom weeks, months, or quarters, where each custom period differs. For example, in the 4-4-5 calendar setup, divide the year into quarters, each comprising two 4-week months and one 5-week month. This calendar setup facilitates more consistent week-to-week and month-to-month financial comparisons across quarters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Custom periods for a specific time level must span one year in the past and three years in the future. For example, if you’re in 2024, create custom periods for the years 2023, 2024, 2025, 2026, and 2027.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51207e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51207e72 ">To create custom calendars:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51207e72 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a custom calendar.
    1. From the App Launcher, find and open **Custom Calendar**.
    2. Click **New**.
    3. Enter a name and ID for the calendar.
    4. Select the sales organization.
    5. Enter a description for the calendar. You can enter descriptions for any language configured in the sales organization.
    6. Save your changes.
2. Create a custom period.
    
    You can create up to 70 custom weeks, 20 custom months, and 5 custom quarters per year. Each custom month can belong to only one custom quarter.
    
    1. Click **New Custom Period**.
    2. Select the start and end date for the custom period.
    3. Select week, month, or quarter as the custom period type.
    4. Enter an ID and select the business year that the custom period belongs to.
    5. Enter a description. You can enter descriptions for any language configured in the sales organization.
    6. Save your changes.
3. Validate your custom calendar.
    1. In the App Launcher, find and select **Custom Calendars**.
    2. Click the custom calendar.
    3. To verify whether the calendar is valid, click **Show Status**.
4. From the App Launcher, find and select **SF Data Sync**.
5. Sync the custom calendar and custom period object with the Consumer Goods Cloud Processing Services.
6. Activate the custom calendar.
    1. From the App Launcher, find and open **Sales Organization**.
    2. Select the sales organization that you created the custom calendar for.
    3. Click **Activate Custom Calendar**.
    4. Select the custom calendar, and click **Confirm**.
    5. Enter the custom calendar’s external ID, and click **Go**.
    6. Confirm and click **Finish**.
        
        The system validates the custom periods. If the validation is successful, the periods are generated in processing services.

#### See Also

- [Create a Sales Organization](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_create_sales_org.htm&release=264.0.0&type=5 "Use a sales organization to segment your data according to geography, product division, or account team. For example, you can create a sales organization for each country that you do business in and define the details, such as currency, language, and products.")