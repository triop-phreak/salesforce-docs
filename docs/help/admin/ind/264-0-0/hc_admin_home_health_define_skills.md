---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa71d031f891ca5b10cd2298138ce0a53dc2c93dfe1f92672f059afccd90b0e5
title: Define Skills and Skill Types for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_define_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23d4e9e99a75f21c4a7c63cab38635d4fac624ecbd7cbb7e7a634d9f514a0569
description: Different types of services require different skills from the caregivers who perform them. Additionally, patients often have different preferences for their caregivers. Use the Skills page in Setup to define both caregiver skills and patient preferences.
products:
  - Health
release: "264"
---
# Define Skills and Skill Types for Home Health

Different types of services require different skills from the caregivers who perform them. Additionally, patients often have different preferences for their caregivers. Use the Skills page in Setup to define both caregiver skills and patient preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117193e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117193e63 ">Create and update skills in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117193e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note While not every preference technically qualifies as a skill, Health Cloud represents all of them in the Skill metadata type.

Define a skill type and then define a skill.

1. In Setup, enter Skill Types in the Quick Find box and select **Skill Types**.
2. Click **New**.
3. Enter a name and developer name for the skill type.
4. Save the Skill Type.
5. Enter Skills in the Quick Find box and select **Skill** in the Skill Settings section.
6. Click **New**.
7. Enter a name, developer name, and description for the skill.
8. Select the skill’s type in the Skill Type field.
9. Save your skill.