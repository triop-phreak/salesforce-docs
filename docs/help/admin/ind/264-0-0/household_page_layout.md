---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f4b4d24ad43b50871485100e97e6e526d36916faf7723e0a2c7b04a29071293
title: Create a Custom Record Type to Represent Households
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/household_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.household_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3a68f63b3bd3738d8bdfc2493e7009ef254a4df277e7305d41ac4d8f5d485ee
description: Set up a custom household page layout with the appropriate fields and create a record type to represent it.
products:
  - Health
release: "264"
---
# Create a Custom Record Type to Represent Households

Set up a custom household page layout with the appropriate fields and create a record type to represent it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that the field-level security of the Source System Identifier, Status Reason, Source System, and Parent Record Type fields is set to visible for all profiles.

1. From the object management settings for Account, select **Page Layouts**.
2. To create a page layout for Household, click **New**.
3. Select Household Layout from the dropdown next to Existing Page Layout, and type a name for the new layout.
4. Save your work.
5. Add fields to the new household layout. For example, Primary Contact.
6. Create a record type. Go to Record Type, and click **New**. Make sure to select Household from the dropdown next to Existing Record Type.
7. Create a label name that matches the name of the new household page layout you created.
8. Select the checkbox for active.
9. Select the checkbox for Make Available next to the profile you want to assign the new record type to, and click **Next**.
10. Select **Apply one layout to all profiles** and then select the page layout you created.
11. Save your changes.