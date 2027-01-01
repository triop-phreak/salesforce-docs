---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d3168856f26c39b764378d1e23a13d41fc7fa13194bbf9f71beb875d179681e
title: Sharing Considerations for Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_sharing_considerations_for_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_sharing_considerations_for_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dce96f883a8ad22b3dfa41d7105b69704406fff91f16cc8016f02751c3952dd5
description: Consider how and when to share application information with applicants.
products:
  - Education
release: "264"
---
# Sharing Considerations for Applications

Consider how and when to share application information with applicants.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Before you set up your application, review these sharing considerations.

- Update your sharing settings so that portal users can see their application data and documents in the portal.
- Application decision records are automatically shared with Experience Cloud users on the date you set for the decision release and early application release. You can set these dates on the application timeline object.
    - If a Decision Release Date value isn't entered, application decision records aren’t shared with portal users.
    - If the Decision Release Date value is in the future, application decision records are shared on that date.
    - If the Decision Release Date value is the current date or in the past, application decision records are shared immediately.
    - For rolling admissions decisions, as previously noted, records are shared immediately when the Decision Release Date value is the current date or in the past. Alternatively, you can enter the same values in Application Open Date and Decision Release Date. This setup shares decision records as soon as they’re created, within the application time frame.
- Test the performance of your Experience Cloud site to account for all situations involving many users or high traffic, such as sharing application decisions on a specific day or time. See [Performance and Scale of Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_plan_performance_scale.htm&language=en_US).

## Update External Sharing Settings

The external sharing settings specified in your org-wide defaults apply to users with a Customer Community Plus license. See [Set Your External Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleview?id=platform.security_owd_external_setting.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The settings in this table are suggestions. Set access to each object to suit your implementation and needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141050e126">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141050e129">Access Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Academic Term </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Academic Year </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Action Plan Template</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Application Decision</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">
              <p>Private</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> The default setting for application
                    decision is Private. To avoid errors, don't change this setting
                    for external users. You can <a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_application_decision_sharing.htm&amp;release=264.0.0&amp;type=5" title="Application decision records are automatically shared with Experience Cloud users on the decision release date and early application release date that you define on the application timeline object.">disable automatic
                      sharing</a>.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Application Render Method</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Application Stage Definition</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Application Timeline </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Contact </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Contact Contact Relationship </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Examination </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Geo Country</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 "> Individual Application </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Individual Application Task</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Learning</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Omni Data Transformation</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Omni Process</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Omni UI Card</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Party Role Relationship </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Person Education </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Person Employment </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Person Examination </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Person Language </td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Preliminary Application Reference</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Private</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e126 ">Program Term Application Timeline</td>

            <td data-label="Access Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d141050e129 ">Public Read Only</td>

          </tr>
        </tbody>
      </table>

## Update Internal Sharing Settings

For users to see relevant objects, make sure that your sharing settings are correctly configured. For example, update the default internal sharing settings so that users can see contacts and applications created by a portal user. These default sharing settings apply to users with a Standard User profile and with the Education Cloud Full Access permission set. See [Set Your Internal Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleview?id=platform.admin_sharing.htm&type=5).