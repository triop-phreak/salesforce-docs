---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9f0cdf7a3ea6d1cf09905f19013efcee8dbbc90ae8f046bcacd741205edeff3
title: Talent Recruitment Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a2139a164b91df4c105e33ee58e1a227061d20fe6bf73a7966e356cadfe7085
description: Before you set up Talent Recruitment Management in Public Sector, complete the prerequisites. With Salesforce Go, you can set up and configure Talent Recruitment Management from one streamlined setup location.
products:
  - Public Sector
release: "264"
---
# Talent Recruitment Management Prerequisites

Before you set up Talent Recruitment Management in Public Sector, complete the prerequisites. With Salesforce Go, you can set up and configure Talent Recruitment Management from one streamlined setup location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Assign Admin Permissions

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e71">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e71 ">To assign permission sets and permission set groups:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e71 ">
                <p>Assign Permission Sets</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

Assign these permission sets to anyone who sets up Talent Recruitment Management.

- Action Plans
- Criteria-Based Search and Filter
- Data Pipelines Base User
- Document Checklist
- Dynamic Assessment Access
- Industries Assessment
- OmniStudio Admin
- Talent Recruitment Management Specialist Access

Alternatively, assign the users the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

## Enable Person Accounts

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e175">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e175 ">To enable person accounts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e175 ">Customize Application AND View All Profiles</td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important

You can’t turn off Person Accounts after they’re enabled. Before you enable Person Accounts, use a sandbox to preview how they affect your Salesforce org.

1. From Setup, in the Quick Find box, enter Person Accounts, and then select **Person Accounts**.
2. Acknowledge the implications of using person accounts.
3. Verify that the Account object has at least one record type.
4. Verify that the user profiles that have Read permission on Accounts also have Read permission on Contacts.
5. Set the org-wide default sharing for Contacts to Controlled by Parent or set the sharing settings for Accounts and Contacts to Private.
6. Turn on Person Accounts.
    
    Salesforce creates the person account record type. If needed, create additional record types for Person Accounts.
7. Under Optional Settings, enable **Turn on the Reports To field on Person Account**.
8. Assign the person account record type to user profiles.

## Enable Talent Recruitment Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e289">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e289 ">To enable Talent Recruitment Management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e289 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Talent, and then select **Talent Recruitment Management**.
2. Turn on Manage talent recruitment and hiring.

## Enable Criteria-Based Search and Filter and Data Pipelines

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e353">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e353 ">To enable Criteria-Based Search and Filter:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e353 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e353 ">To enable Data Pipelines:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e353 ">Data Pipelines Base User</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
2. Turn on Criteria-Based Search and Filter.
3. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**.
4. Turn on Data Pipelines.

## Enable Standard Omnistudio Runtime

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e444">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e444 ">To enable Omnistudio settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e444 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

To enable standard Omnistudio runtime, turn off the Omnistudio managed package runtime.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **Omnistudio Settings**.
2. Disable Managed Package Runtime.

## Enable Document Checklist Items

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e514">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e514 ">To enable Document Checklist Items:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e514 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Document Checklist, and then select **Document Checklist Settings**.
2. Turn on Checklist Items with Attachments.

## Enable Digital Experiences

See [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).

## Enable Discovery Framework

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e600">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e600 ">To enable Discovery Framework:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e600 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

Enable Discovery Framework.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Assessments, select **General Settings**.
2. Turn on Discovery Framework.

## Share Records with Users

Share relevant records with recruiters, hiring managers, interviewers and applicants so that they can see the relevant records and use the workflows. For example,. Postings, and recruitment content sections.

Use any platform sharing mechanism, such as:

- Sharing sets
- Sharing rules
- Apex
- Flows

## Configure File Upload and Download Security in Public Sector

Control how file types are handled during download and upload. For example, prevent users from uploading file types that are a security risk. Or show users PDF files in a browser window instead of downloading them.

See [Configure File Upload and Download Security Settings](https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&type=5&language=en_US).

## Customize the Talent Recruitment Management App's Navigation Menu

Add items to the app’s navigation menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46494e731">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e731 ">To edit the navigation menu:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46494e731 ">Customize Application AND Talent Recruitment Management Specialist Access</td>

            </tr>
          </tbody>
        </table>

1. In the Talent Recruitment Management app, from the app navigation menu, select **Edit**.
2. Click **Add More Items**.
3. Search for Vetting Evaluations, and select **Vetting Evaluations** and **Employment Offer Vetting Evaluations**.
4. Add the items to the navigation menu and save your changes.
5. Similarly, add the Employee and Employer navigation items.