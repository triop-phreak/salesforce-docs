---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03f27d23e18928838690438d36b00f543db5fe3b8cfc120d0061f973a494858f
title: Enable Users to Add Reciprocal Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_settings_reciprocal_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_settings_reciprocal_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a97d8ce52b01151375a5a2af7ddaf17c6207189c379df25f71349e7d6a16eef
description: To enable your users to create reciprocal roles, grant them access to the contact role record type.
products:
  - Health
release: "264"
---
# Enable Users to Add Reciprocal Roles

To enable your users to create reciprocal roles, grant them access to the contact role record type.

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

1. From Setup, in the Quick Find, box enter Profiles, and select **Profiles**.
2. Select the user’s profile. For example, System Administrator.
3. Navigate to the Record Type Settings section.
4. Click **Edit** next to Reciprocal Roles.
5. Drag **Contact Role** from the Available Record Types to the Selected Record Types. Make sure the default record type is **Contact Role**.
6. Save your work.