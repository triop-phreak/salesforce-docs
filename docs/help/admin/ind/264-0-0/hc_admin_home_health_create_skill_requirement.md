---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b08ac6041aabeb5061b02a1d9ed9c1273ef4a1506a20081e6d0637582502f99f
title: Add Required Skills to Work Types for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_skill_requirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_skill_requirement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61a76e767607af9d4f59a2e55a79077f330c052cbd0941826a422dc46a6722b3
description: Create service resource skill records to specify which skills are required for the different home health services your organization offers.
products:
  - Health
release: "264"
---
# Add Required Skills to Work Types for Home Health

Create service resource skill records to specify which skills are required for the different home health services your organization offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169972e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169972e63 ">Add required skills to work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169972e63 ">Edit on work types</td>

          </tr>
        </tbody>
      </table>

Before you begin, add the Skill Requirements related list to the Work Type page layout. Go to the Object Manager in Setup, open the Work Type object, and add the related list to the page layout.

1. From the App Launcher, open the Field Service Admin app, and then select **Work Types**.
2. Select a work type that you want to add required skills for.
3. Click the **Related** tab.
4. In the Skill Requirements related list, click **New**.
5. In Required For, select the work type.
6. In Skill Required, select the skill.
7. In Skill Level, enter the skill level required for the service.
8. Save your record.
9. Repeat these steps to specify all the skills required for the work type.