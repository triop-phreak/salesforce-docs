---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e66318527b9006456a19e33e2899d7ec01ddba1997f3d4ae3063271d055945b
title: Create Partner User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance_create_a_partner_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_a_partner_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e21d7c1914bcb95ea867ba5a8dfeb9d27c2169ceff6c51ea5ade041df553132
description: Create the DHI Partner User and Medicare Sales Partner User profiles, and grant the system permissions that those partner users need.
products:
  - Health
release: "264"
---
# Create Partner User Profiles

Create the DHI Partner User and Medicare Sales Partner User profiles, and grant the system permissions that those partner users need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d180199e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180199e64 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180199e64 ">
              <p>Manage External Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To create the partner profile, from Setup, enter Profiles in the Quick Find box, and then select **Profiles**.
2. Click **Clone** next to an existing partner-facing profile, such as Partner User.
3. For Profile Name, enter DHI Partner User.
4. Click **Save**.
5. Repeat the clone to create the second profile. For Profile Name, enter Medicare Sales Partner User, and then save.
6. On the DHI Partner User profile page, click **Edit**.
7. In the General User Permissions section, select **View Product Catalog for Partner Community User**, **View Product Catalog via API for Partner Community User**, **Run Flows**, and **Allow access to Product Discovery**.
8. In the Administrative Permissions section, select **API Enabled** and **Manage Revenue Cloud**.
9. Select **FHIR R4 for Experience Cloud Sites**.
10. Save your changes.
11. Open the Medicare Sales Partner User profile, click **Edit**, select the same permissions, and then save.