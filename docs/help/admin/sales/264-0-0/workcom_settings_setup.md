---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d345b6580090c2382e2902ad6cad6eb8444450c7d37e66219aa2a4d234fc55c6
title: Enable or Disable WDC Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_settings_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_settings_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23681d3eaaab8b53dd2d18a7fa9f1dd18c2681f988733f7b42f0979021197d4f
description: On the WDC Settings page, you can enable and disable features like Thanks and Skills for your organization.
products:
  - Sales Cloud
release: "264"
---
# Enable or Disable WDC Settings

On the WDC Settings page, you can enable and disable features like Thanks and Skills for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Starting in Spring ’22, WDC isn’t available to new Salesforce customers. For existing customers, WDC features and records from Badges, Skills, and Thanks aren’t affected and will remain available in the application beyond Spring ’22. WDC Goals, Coaching, Feedback, Performance, and Rewards features won’t appear in the application anymore, and records created previously will no longer be accessible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note On May 1, 2020, we rebranded this suite. It's now called WDC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12254e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e82 ">To edit WDC settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter “WDC Settings” in the Quick Find box, then select **WDC Settings**.
2. Select the WDC feature you want to enable or deselect the feature you want to disable.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:23.954372623574148%">
              <col style="width:23.954372623574148%">
              <col style="width:52.09125475285171%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12254e137">Feature</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12254e140">Section</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12254e143">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e137 ">Enable Thanks</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e140 ">
                  <strong class="uicontrol">Thanks Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e143 ">
                  <p>Enable Thanks to allow users to recognize others with thanks badges on the Chatter
                    feed.</p>
                  <p style="margin-bottom:0;">If you disable this setting, users no longer see the Thanks action in the Chatter
                    publisher. However, they can still see previously created Thanks posts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e137 ">Enable Skills</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e140 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e143 ">Enable Skills to allow users to add skills to their profiles and endorse the skills of
                  other users. Enabling this setting replaces the Knowledgeable About widget on Chatter
                  profiles.</td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e137 ">Restrict Skill and Endorsement Editing to Record Detail Pages</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e140 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e143 ">
                  <p>Disables inline editing of skills and endorsements on Chatter profiles, and restricts
                    editing to record detail pages. Recommended if you have customized these objects with custom
                    required fields.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Don’t enable this setting if you want to use skills in Chatter
                        profiles.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e137 ">Enable Automatic Skill Feed Posts</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e140 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e143 ">Enable to automatically create Chatter feed posts when a user adds a new
                  skill.</td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e137 ">Enable Suggested Skills</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e140 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12254e143 ">Enable Suggested Skills to have the skills widget suggest skills for users to add
                  based on their Chatter Topics activity.</td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.

#### See Also

- [Set Up WDC](https://help.salesforce.com/s/articleView?id=sales.workcom_intro.htm&release=264.0.0&type=5 "Set up WDC and its features.")
- [WDC Editions and Permissions](https://help.salesforce.com/s/articleView?id=sales.workcom_perms.htm&release=264.0.0&type=5 "Skills and Thanks functionality are freely available to Sales users. The permissions and preferences necessary for different tasks are broken up by feature area.")
- [Skills Customization](https://help.salesforce.com/s/articleView?id=sales.workcom_skills_customization.htm&release=264.0.0&type=5 "You can change object permissions for the skill and endorsement objects to suit the needs of your organization.")