---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9978d1311d7a4624b4e00e9a9f9a330e75aa4c6de2a66056988d18eb890663ad
title: Set Up the Collections Specialist Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_collections_specialist_console_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_collections_specialist_console_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efede654dacabc2357341ebdc41114027669b681faf0e0b3e6877d7755858173
description: "Grant your collections team access to the Collections Specialist Console: turn on the tab and add the console to the Collections app."
products:
  - Revenue Cloud
release: "264"
---
# Set Up the Collections Specialist Console

Grant your collections team access to the Collections Specialist Console: turn on the tab and add the console to the Collections app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18987e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18987e73 ">To set up the Collections Specialist Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18987e73 ">
              <p>System Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Billing Collections and Recovery
                Specialist permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select the profile assigned to your collections team.
3. Under Tab Settings, make sure the Collections Specialist Console tab's visibility is set to **Default On**.
4. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
5. Find the Collections app and click **Edit**.
6. In App Options or Navigation Items, add the Collections Specialist Console page, and then save your changes.
7. Grant field-level security access to the Initial Due Amount field on the Collection Plan Item object for the profile or permission set your collections team uses. Without this access, the Collection Progress chart in the console appears empty for those users.

After setup, assign the Billing Collections and Recovery Specialist permission set to each user who opens the console.