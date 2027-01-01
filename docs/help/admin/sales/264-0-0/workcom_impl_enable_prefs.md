---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0b0476a2b8ab92d80a67df514dbce179807c50e6dd6e53f4f5aa073a7139945
title: Enable WDC Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_enable_prefs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_enable_prefs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e60bc45296b0a7c537498ad7bebb8f871ee23899a7fd6e39eb7965500a7c2c6
description: Administrators can enable preferences for WDC features on the WDC Settings page.
products:
  - Sales Cloud
release: "264"
---
# Enable WDC Features

Administrators can enable preferences for WDC features on the WDC Settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong>WDC</strong> is available for existing WDC customers in <strong>Professional Edition</strong>,
                <strong>Enterprise Edition</strong>, <strong>Performance Edition</strong>, <strong>Unlimited Edition</strong>, and
                <strong>Developer Edition</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66764e86">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e86 ">To enable WDC features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter WDC Settings in the Quick Find box, then select **WDC Settings**.
2. Select the WDC features you want to enable:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:23.954372623574148%">
              <col style="width:23.954372623574148%">
              <col style="width:52.09125475285171%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66764e144">Feature</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66764e147">Section</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66764e150">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e144 ">Enable Thanks</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e147 ">
                  <strong class="uicontrol">Thanks Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e150 ">
                  <p>Enable Thanks to allow users to recognize others with thanks badges on the Chatter
                    feed.</p>
                  <p style="margin-bottom:0;">If you disable this setting, users no longer see the Thanks action in the Chatter
                    publisher. However, they can still see previously created Thanks posts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e144 ">Enable Skills</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e147 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e150 ">Enable Skills to allow users to add skills to their profiles and endorse the skills of
                  other users. Enabling this setting replaces the Knowledgeable About widget on Chatter
                  profiles.</td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e144 ">Restrict Skill and Endorsement Editing to Record Detail Pages</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e147 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e150 ">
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
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e144 ">Enable Automatic Skill Feed Posts</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e147 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e150 ">Enable to automatically create Chatter feed posts when a user adds a new
                  skill.</td>

              </tr>
              <tr class="">
                <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e144 ">Enable Suggested Skills</td>

                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e147 ">
                  <strong class="uicontrol">Skills Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66764e150 ">Enable Suggested Skills to have the skills widget suggest skills for users to add
                  based on their Chatter Topics activity.</td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.

- **[Assign WDC Permission Sets](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_permsets.htm&release=264.0.0&type=5)**  
    Assign permission sets with WDC access to your users from Setup.
- **[Assign WDC Profiles](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_profiles.htm&release=264.0.0&type=5)**  
    Assign profiles with WDC access to your users from Setup.

#### See Also

- [Assign WDC Permission Sets](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_permsets.htm&release=264.0.0&type=5 "Assign permission sets with WDC access to your users from Setup.")