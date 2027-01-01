---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9011ee0c15ec383fd1088cfef58c34411571f1b7b1360a30fb658baae39859b4
title: Ease Restrictions For New Business Years
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_future_business_years.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_future_business_years.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40faca96dfc393119d3b97cdc0878d5c1b4971242634f8ce4fba7fc7497898f9
description: To create a business year that spans from 360 to 380 days and can start on any day of the month, remove these restrictions on the business year and sales organization objects.
products:
  - Consumer Goods
release: "264"
---
# Ease Restrictions For New Business Years

To create a business year that spans from 360 to 380 days and can start on any day of the month, remove these restrictions on the business year and sales organization objects.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107438e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107438e66 ">To update the business year and sales organization settings in object manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107438e66 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Update the Page Layout settings for the business year object.
    1. From the object manager settings for business year, go to **Page Layouts**.
    2. Select **Business Year Layout**.
    3. Add the Year Number, Date From, and Date Thru fields to the Settings section.
    4. Select **Required** in each of the added field properties.
    5. Ensure that the edit action is added as a Salesforce Mobile Lightning Experience Action.
    6. Ensure that **Edit** is added as a Standard Button.
2. Update the Buttons, Links and Actions settings for the business year object.
    1. From the object manager settings for Business Year, go to **Buttons, Links, and Actions**.
    2. Edit the New Action.
    3. Select **No override (use default)** for Salesforce Classic Override.
    4. Select **Use the Salesforce Classic Override** for Lightning Experience Override and Mobile Override.
3. Update the Page Layout settings for the sales organization object.
    1. From the object manager settings for Sales Organization, go to **Page Layout**.
    2. Select **Sales Organization Layout**.
    3. Add the **Business Years** related lists, if it isn’t already added.
    4. Under Related Lists, click the settings icon next to Business Years.
    5. Move the **New In Bulk** button to **Selected Buttons** list.
4. Save your changes.