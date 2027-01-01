---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d3d14bfe00502d2195b2e2e1a48fc33aef5b66830f91ca5510a22f13aa56861
title: Create a Business Year
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_sales_org_adding_business_years_to_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_adding_business_years_to_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd1e4c3e2bae7ad04fdbac86117a10aed33242e1edf1b5f912e6d2ee4bc0c10e
description: Business years define the annual time level in your sales organization. Creating and activating business years in your sales organization is essential for using features such as customer business plans (CBP) and real-time reporting (RTR) in Consumer Goods Cloud.
products:
  - Consumer Goods
release: "264"
---
# Create a Business Year

Business years define the annual time level in your sales organization. Creating and activating business years in your sales organization is essential for using features such as customer business plans (CBP) and real-time reporting (RTR) in Consumer Goods Cloud.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Before you activate business years in your sales organization, create business years for current, previous, and upcoming years. You can add or update future business years as necessary.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81777e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81777e69 ">To create a business year calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81777e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open **Sales Organization**.
2. Select the sales organization.
3. Create a single business year that spans from 360 to 380 days and can start on any day of the month.
    
    To ensure continuity, don’t create overlapping business years or gaps between them.
    
    1. From the Business Year related list, click **New**.
    2. Enter a description of the business year in the languages configured for the sales organization.
    3. Select the start date; the start year, and the end year are automatically populated.
    4. Click **Confirm**.
4. Alternatively, you can create multiple business years for your sales organization.
    1. From the Business Year related list, click **New in Bulk**.
    2. Select the start year, and the end year is automatically populated. For creating subsequent business years, select the end year.
    3. Click **Confirm**.
5. From the App Launcher, find and select **SF Data Sync**.
6. Sync the business year object with the Consumer Goods Cloud Processing Services.
7. Click **Activate Business Years**.
    
    Business years not yet activated within a sales organization can be updated and deleted. However, once activated, you can’t update or delete current and past business years.
    
    If the business years are valid in the CG Cloud Processing Service, the system performs these actions:
    
    - Generates periods for each business year in the CG Cloud Processing Services.
    - Registers the activation in the CG Cloud Processing Services.
    - Sets the Has Activated Business Years field in the sales organization as True.

#### See Also

- [Calendars](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_custom_calendars_parent.htm&release=264.0.0&type=5 "Business years define the annual time frame for your sales organization. You can align your business year with the Gregorian calendar, or have business years range from 360 to 380 days and begin on any chosen day of the month.")
- [Create a Custom Calendar](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_custom_calendar.htm&release=264.0.0&type=5 "For better accuracy and consistency in financial reporting and analysis, create custom calendars with tailored weeks, months, or quarters.")