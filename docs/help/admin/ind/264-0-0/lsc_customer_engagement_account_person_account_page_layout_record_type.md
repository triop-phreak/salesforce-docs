---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1878858972afc84226183b501ec17c6181209234ae603f5fe0e5e0ead43e7580
title: Create Account and Person Account Page Layouts and Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_account_person_account_page_layout_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_person_account_page_layout_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f2ed4adea663f56ef198b907e063698e81ebf144300c823f31128f2ec6fab9f
description: Create a page layout and a record type for the healthcare organization (HCO) and healthcare professional (HCP) records that you create and maintain in Life Sciences Cloud.
products:
  - Life Sciences
release: "264"
---
# Create Account and Person Account Page Layouts and Record Types

Create a page layout and a record type for the healthcare organization (HCO) and healthcare professional (HCP) records that you create and maintain in Life Sciences Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130769e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130769e68 ">To create page layouts and record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130769e68 ">Life Sciences Commercial Admin and Health Cloud Starter permission sets</td>

          </tr>
        </tbody>
      </table>

## Create an Account Page Layout and Record Type for Healthcare Organizations (HCOs)

Create a page layout and a record type for the healthcare organization records that you create and maintain in Life Sciences Cloud.

1. Create a page layout for a healthcare organization.
    1. From Setup, go to **Object Manager**.
    2. Search for and select **Account**, and then select **Page Layouts**.
    3. Click **New**.
    4. Select an existing page layout from the dropdown. The first time you do this, select **Account Layout**, which is the default layout.
    5. Enter a name for the new layout, and then click **Save**. For example, enter HCO Account Layout.
    6. Configure the layout to show the fields that your organization uses for business records.
    7. Add the **Contact Point Addresses**, **Contact Point Emails**, **Contact Point Phones**, and **Business Licenses** related lists to the layout.
    8. Save your changes.
2. Create a record type for a healthcare organization.
    1. From the Account object, select **Record Types**.
    2. Click **New**.
    3. Select a Business record type from the dropdown.
    4. Enter a label for the new record type. For example, enter Healthcare Organization.
    5. Select **Active**.
    6. Select the profiles for which you want to make this record type available, and then make this the default record type for profiles as needed.
    7. Click **Next**.
    8. Assign the page layout you created in step 1 to all the profiles or specific profiles.
    9. Save your changes.

## Create a Person Account Page Layout and Record Type for Healthcare Professionals (HCPs)

Create a page layout and a record type for the healthcare professional records that you create and maintain in Life Sciences Cloud. Person Accounts represent people in Life Sciences Cloud.

Prerequisite: [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_person_account.htm&release=264.0.0&type=5 "Enable person accounts so that you can use them to represent patients and members in your Life Sciences Cloud org.").

1. Create a page layout for a person.
    1. From Setup, go to **Object Manager**.
    2. Search for and select **Person Account**, and then select **Page Layouts**.
    3. Click **New**.
    4. Select an existing page layout from the dropdown.
    5. Enter a name for the new layout, and then click **Save**. For example, enter HCP Person Account Layout.
    6. Configure the layout to show the fields that your organization uses for people records.
    7. Add the **Contact Point Addresses**, **Contact Point Emails**, **Contact Point Phones**, and **Business Licenses** related lists to the layout.
    8. Save your changes.
2. Create a record type for a healthcare professional.
    1. From the Person Account object, select **Record Types**.
    2. Click **New**.
    3. Select the existing Person Account record type from the dropdown.
    4. Enter a label for the new record type. For example, enter Healthcare Professional.
    5. Select **Active**.
    6. Select the profiles for which you want to make this record type available, and then make this the default record type for profiles as needed.
    7. Click **Next**.
    8. Assign the page layout you created in step 1 to all the profiles or specific profiles.
    9. Save your changes.