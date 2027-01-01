---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff12ef105f7944e041bc1fc29f7294baba954c78f63d340a21da15ce9466fa7a
title: Assign Behavioral Health App Permission Sets to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_behavioral_health_app_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_behavioral_health_app_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b405b62da3b698448bb643328d3677b4a88f80fc03626272df6923ce6905f4b1
description: Provide behavioral or mental healthcare specialists and intake specialists with the permission sets required to use the Behavioral Health app. Permission set licenses are assigned by default when you assign permission sets to users.
products:
  - Health
release: "264"
---
# Assign Behavioral Health App Permission Sets to Users

Provide behavioral or mental healthcare specialists and intake specialists with the permission sets required to use the Behavioral Health app. Permission set licenses are assigned by default when you assign permission sets to users.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65648e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65648e66 ">To use the Behavioral Health app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65648e66 ">
              <p>Health Cloud Behavioral Health App permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for and then select **Permission Sets**.
2. Select the Health Cloud Behavioral Health App permission set.
3. Click **Manage Assignments**, click **Add Assignments**, select the users you want to assign to this permisson set, click **Assign**, and then click **Done**.
4. Repeat the prior steps to assign users to the OmniStudio User permission set.
    1. Health Cloud Foundation
    2. OmniStudio User (if you see two OmniStudio User permission sets, assign users to both of them)