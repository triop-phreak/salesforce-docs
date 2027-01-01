---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4e43397a26bacc5138c6a2b4720edf443cc28fbbf46ad307326899e103175fb
title: Enable Skill Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96a22b0bdee7f860dba3fd88fe7fa0c0457f9dafbee4d443e03787dfc931ec3a
description: Assign the AI Skill User or AI Skill Manager permission set to access Skill Builder in the App Launcher, Agentforce Studio, and Agentforce Coworker.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Enable Skill Builder

Assign the AI Skill User or AI Skill Manager permission set to access Skill Builder in the App Launcher, Agentforce Studio, and Agentforce Coworker.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d223901e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223901e69 ">To create, edit, run, and share your own skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223901e69 ">
              <p>AI Skill User permission set</p>
              <ul>
                <li>Skill User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223901e69 ">To create, edit, run, and share all skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223901e69 ">
              <p>AI Skill Manager permission set</p>
              <ul>
                <li>Skill User</li>

                <li>Skill Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Provision the Einstein Prompt Builder add-on before you assign the AI Skill User permission set. Provision the Einstein Platform add-on before you assign the AI Skill Manager permission set. Each assignment uses a license seat.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Assign the AI Skill User permission set to people who create and run their own skills.
3. To let someone manage every skill in the org, assign the AI Skill Manager permission set.
4. From the App Launcher, open **Agentforce Studio**.
5. In the left navigation, select **Skills**.
6. In Agentforce Coworker, open the **Skills** tab.

**Skills** appears in the left navigation of Agentforce Studio. In Agentforce Coworker, **My Skills** and **Browse** appear on the **Skills** tab.

If **Skills** doesn’t appear, then confirm that each person you assigned has the AI Skill User or AI Skill Manager permission set and that Einstein Generative AI is turned on.

#### See Also

- [Give Users Access to Skills](https://help.salesforce.com/s/articleView?id=ai.skill_builder_give_users_access.htm&release=264.0.0&type=5 "Assign AI Skill User or AI Skill Manager, and then decide who can use each skill.")
- [Get to Know Skills and Skill Builder](https://help.salesforce.com/s/articleView?id=ai.skill_builder_get_to_know.htm&release=264.0.0&type=5 "Learn what a skill is, how Skill Builder is organized, and when to use a skill.")