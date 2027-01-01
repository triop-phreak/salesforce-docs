---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d234abaf9f6205c637f89d0f576d1519ea8c263c93ecd9065c8377a0999bd225
title: Skill Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cb8e84133d3f22b5b61f6a98b8c2d377c5eeb5f2f865bc9dc6b7b6247b48a7b
description: A skill version is a snapshot of a skill’s instructions and configuration. The published version is the one that runs.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Skill Versions

A skill version is a snapshot of a skill’s instructions and configuration. The published version is the one that runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232279e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232279e67 ">To create, edit, run, and share your own skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232279e67 ">
            <p>AI Skill User permission set</p>
            <ul>
              <li>Skill User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232279e67 ">To create, edit, run, and share all skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232279e67 ">
            <p>AI Skill Manager permission set</p>
            <ul>
              <li>Skill User</li>

              <li>Skill Manager</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

To keep a version, click **Save as a New Version**. To select that version, click **Publish**.

Only one version runs at a time. If you publish a new version, that version replaces the one that ran before.

To stop the skill from running, click **Unpublish**. Unpublish stops runs and removes the skill from My Skills. The skill doesn’t run again until you publish a version.

Delete draft versions. To delete the version that runs, unpublish it or publish a different version first.

#### See Also

- [Copy a Skill](https://help.salesforce.com/s/articleView?id=ai.skill_builder_copy.htm&release=264.0.0&type=5 "Create a copy of a skill so that you own it and can edit it.")
- [Create a Skill in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_studio.htm&release=264.0.0&type=5 "Create a skill in Skill Builder, and then add instructions and context.")
- [Manage Skills](https://help.salesforce.com/s/articleView?id=ai.skill_builder_manage.htm&release=264.0.0&type=5 "Share skills and choose which published skills appear in My Skills.")