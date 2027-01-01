---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d18fa01b530d92ea329502b9500f1b2c12cfc96a7be0137d2d704a4913f52c40
title: Configure Field-Level Security for Response Value Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_configure_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 614861c269334ed2d2fa04f092877ab31730061444b83a511e9cf251d6faf185
description: Give your users access to the Response Value Score field so they can evaluate and track assessment scores.
products:
  - Health
release: "264"
---
# Configure Field-Level Security for Response Value Score

Give your users access to the Response Value Score field so they can evaluate and track assessment scores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37321e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37321e66 ">To modify objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37321e66 ">Health Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to **Object Manager**.
2. Find and select **Assessment Question Response**.
3. Go to **Fields & Relationships**, then click **Response Value Score**.
4. Click **Set Field-Level Security**.
5. Select the **Visible** checkbox for the appropriate user profiles.
6. Click **Save**.