---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d13c5ba43ad5b462761c3be06f0156cfa3cca3148765d890b87df0a50ade6fe
title: Create Records for Healthcare Organizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_create_records_for_healthcare_organizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_create_records_for_healthcare_organizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 161ea3e22ddc7bd486e24617b0251fa3e338206ad04d6bdfc76960c1b7cdb060
description: Create a business account record to represent a healthcare facility as an organization and create a healthcare provider record to represent what the organization does.
products:
  - Health
release: "264"
---
# Create Records for Healthcare Organizations

Create a business account record to represent a healthcare facility as an organization and create a healthcare provider record to represent what the organization does.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114806e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114806e66 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114806e66 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

Healthcare provider records store business-level details about the healthcare organization or person, such as the provider type.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select the appropriate business account record type for the provider organization.
4. Enter the name of the organization.
5. Enter the organization's address and contact information.
6. Save your changes.
7. From the App Launcher, find and select **Healthcare Providers**.
8. Click **New**.
9. For Healthcare Provider Name, enter the organization's name.
10. For Account, select the business account you created for the organization earlier.
11. Enter optional data such as the provider type. For example, select Hospital for the provider type.
12. For Status, select **Active** to show the provider's current status is active.
13. Save your changes.