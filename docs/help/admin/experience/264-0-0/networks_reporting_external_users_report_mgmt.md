---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dfcc80202caed1f820319d1b2fc22159ca28039a941b5f596bdd0abefbd27f4
title: Allow External Users to Create and Edit Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_reporting_external_users_report_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_reporting_external_users_report_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d6aeab7bfd4f0cf3d06581557d946850bab09365bc1a5ebee2c35ac80da527
description: Partner and customer users can create, delete, and edit reports in their own personal folder or, with sufficient permission, in a privately shared folder. Grant partner and customer users permissions to create and edit reports through their profiles or permission sets. After you grant the required permissions, partners and customers can use the drag-and-drop Report Builder tool.
products:
  - Experiences
release: "264"
---
# Allow External Users to Create and Edit Reports

Partner and customer users can create, delete, and edit reports in their own personal folder or, with sufficient permission, in a privately shared folder. Grant partner and customer users permissions to create and edit reports through their profiles or permission sets. After you grant the required permissions, partners and customers can use the drag-and-drop Report Builder tool.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19403e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e79 ">To create permission sets or enable custom permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e79 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e79 ">To assign a permission set to a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e79 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e79 ">To share a report folder with external users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e79 ">Manager folder access or Manage Reports in Public Folders</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important

- If your org was created before the Summer ’13 release, then before granting external users permissions you must first turn on enhanced sharing for reports and dashboards.
- To create, customize, and delete reports, external users must use the Report Builder tool.

Data visibility is based on two things: the user role the partner or customer belongs to and your organization’s sharing rules. Your organization’s field-level security is respected. So, if a field isn’t visible for external users, a partner or customer user doesn’t see it in Report Builder.

1. To let external users create and edit reports, assign Create and Customize Reports, Report Builder, and Edit My Reports permissions through custom profiles or permission sets. If you want external users to export report data, also assign them Export Reports permission.
    
    In Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets** or **Profiles**. Assign the following permissions:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:56.89655172413792%">
              <col style="width:43.103448275862064%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d19403e168">External User Permissions Needed to Create and
                  Edit Reports</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="External User Permissions Needed to Create and Edit Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e168 ">To create, customize, and delete reports in a personal folder:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e168 ">Create and Customize Reports</td>

              </tr>
              <tr class="">
                <td data-label="External User Permissions Needed to Create and Edit Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e168 ">To create, customize and delete their own reports in a privately shared folder with
                  Viewer access:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e168 ">Edit My Reports</td>

              </tr>
              <tr class="">
                <td data-label="External User Permissions Needed to Create and Edit Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e168 ">To export report data:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19403e168 ">Export Reports</td>

              </tr>
            </tbody>
          </table>
    
    You can give permission to create and edit reports to all role-based external users with licenses. For example, you can give permission to Customer Community Plus and Partner Community. You can also give permission to all legacy role-based portal licenses, such as Customer Portal and Gold Partner.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note
    
    - These permissions aren’t available to high-volume user licenses, such as Customer Community, High Volume Customer Portal, Service Cloud Portal, and Authenticated Website.
    - External users with legacy portal licenses can create and edit reports in Experience Cloud sites, but not in portals.
    - Users with Customer Account Portal, Partner Central, and Customer Service templates can create, edit, and delete reports in Experience Cloud sites. If you don’t see the New Report button, enable reports and add the Report List page to your site. If the button doesn’t appear after you enable Reports, republish your site.
    - Objects that don’t have a sharing rule for external users can’t be accessed by external users with the licenses listed. If an object is set to Public Read and no sharing rule is present, it shows an error on the report when accessed by the external user.
    - Objects that don’t support standard sharing (using Sharing settings) aren’t visible in reports intended for external users.
2. If you want your external users to create or edit reports in a privately shared folder, grant them Viewer access on the folder.
    
    On the **Reports** tab in the Folders view, click ![Pin icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/pin.png) next to the folder you want to share, then select **Share**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Partner and customer users can’t create, edit, or view reports in the Unfiled Public Reports folder.
    
    ![Screenshot of sharing a report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_reports_folder_share.png)

Depending on the objects, fields, and categories that your external users can access, they sometimes see custom report types in the UI when they create a report. If a user has read access on any fields or objects included in the custom report type, custom report types are visible.

- **[Create a Report from Your Site with Report Builder](https://help.salesforce.com/s/articleView?id=experience.networks_report_builder_page.htm&release=264.0.0&type=5)**  
    With the new Report Builder page, external users can create, edit, and delete reports directly from their Experience Cloud site.