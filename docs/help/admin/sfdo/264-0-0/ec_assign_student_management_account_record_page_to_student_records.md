---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaca9a6ded1366511a07b4808f12843d949256b5a2bad6c00fb39abbae77d23f
title: Assign the Student Management Account Record Page to Student Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_student_management_account_record_page_to_student_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_student_management_account_record_page_to_student_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d47a29a5af1c26c957c71bd30f93001f78f7416a2456e392e57cbfd4a107b143
description: Replace the regular person account layout with the student record layout by assigning Student Management Account Record Page to the person account record type. Then assign the page to profiles for advisors and registrars.
products:
  - Education
release: "264"
---
# Assign the Student Management Account Record Page to Student Records

Replace the regular person account layout with the student record layout by assigning Student Management Account Record Page to the person account record type. Then assign the page to profiles for advisors and registrars.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97817e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97817e74 ">To customize the Student Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97817e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Student Management**.
2. Open an Account record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note To apply the flexipage template, you must use a standard Account record page, and not a Person Account record page. Assign the new layout to person accounts when you activate the page.
3. Click ![Setup menu gear icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/Setup_Menu_Gear_Icon.png), and then click **Edit Page**.
    
    The page opens in Lightning App Builder.
4. In Label, enter Student Management Account Record Page.
5. In API Name, enter Student\_Management\_Account\_Record\_Page.
6. Save your changes.
7. Click **Activate**.
8. Click the **App, Record Type, and Profile** tab.
9. Click **Assign to Apps, Record Types, and Profiles**.
10. Select **Student Management**, and then click **Next**.
11. Select a form factor, and then click **Next**.
12. Select **Person Account** as the record type, and then click **Next**.
13. Select the profiles that you want to assign profiles to the Student Management Account Record Page, and then click **Next**.
14. Review your assignments and save your changes.

See Also:

- [Assign Page Layouts to Profiles or Record Types](https://help.salesforce.com/s/articleView?id=platform.layouts_assigning.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)