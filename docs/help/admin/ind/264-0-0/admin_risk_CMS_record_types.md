---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0edcc43553301fd98dfe5b123b350634a15a5043112d5f6a864e285afbe078b9
title: Add Risk Scoring Record Types to the Admin Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_risk_CMS_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_risk_CMS_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d073fc8535109c89a9d13bf223eb8e7fbb569c59c77e457d489054f11a9ba665
description: To expose CMS Risk Scoring data in a CRM Analytics dashboard, you must add the associated record types to the Health Cloud admin profile.
products:
  - Health
release: "264"
---
# Add Risk Scoring Record Types to the Admin Profile

To expose CMS Risk Scoring data in a CRM Analytics dashboard, you must add the associated record types to the Health Cloud admin profile.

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

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Select the Health Cloud Admin profile, click **Clone**, and name the new profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you’ve already created a custom admin profile, click **Edit** to add the record types.
3. In the Custom Record Type Settings, click **Edit** next to the Program object.
4. Add the CMS Risk Scoring record type to the Selected Record Types picklist.
5. Select the CMS Risk Scoring as the default record type.
6. Click **Save**.