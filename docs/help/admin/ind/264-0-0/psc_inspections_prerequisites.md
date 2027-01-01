---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7274e44c40c3bfd5bd274a57ca5ac395e662e604c66ca8df8ba6e62b6e30a6c
title: Inspections Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inspections_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inspections_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dff01ecc6eda1c36f6b88873aab401373b6810c690c55d0a5dd68adcdb083a0f
description: Before you set up inspections in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Inspections Prerequisites

Before you set up inspections in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98191e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e60 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e60 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e60 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

## Configure Inspections-Related Page Layouts

1. Add useful related lists on the pages related to inspections. Use this table as a guide.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98191e140">Page Layout</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98191e143">Related Lists</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Assessment Indicator Definition</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Assessment Indicator Defined Value</li>

                      <li>Regulatory Code Assessment Indicators</li>

                      <li>Violation Type Assessment Indicators</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Assessment Task</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Inspection Assessment Indicator </li>

                      <li>Files</li>

                      <li>Notes</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Assessment Task Definition</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Assessment Indicator Definition </li>

                      <li>Files</li>

                      <li>Notes</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Inspection Assessment Indicator</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Assessment Indicator Value </li>

                      <li>Files</li>

                      <li>Regulatory Code Violations</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Regulatory Code</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Regulatory Code Assessment Indicators</li>

                      <li>Regulatory Code Violations</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Regulatory Code Violation</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Regulatory Transaction Fees</li>

                      <li>Violation Enforcement Actions </li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e140 ">Violation Type</td>

                  <td data-label="Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d98191e143 ">
                    <ul>
                      <li>Regulatory Code Violations</li>

                      <li>Violation Type Assessment Indicators</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note This is not an exhaustive list. You can always update page layouts later, when a particular related list is required.
2. Give inspectors the ability to add notes to visits and assessment tasks: On the visit page layout and on the assessment task page layout, add **New Note** to the Salesforce Mobile and Lightning Experience Actions list.

## Assign Permissions

1. Assign these permission sets to anyone who configures regulatory codes, assessment indicator and assessment task definitions, and other inspection entities.
    - Public Sector Access OR Public Sector Field Access
    - Industries Visit
2. Assign these permission sets to users who create, assign, or conduct inspections or visits.
    - Public Sector Access OR Public Sector Field Access
    - Industries Visit
    - Action Plans

## Create Regulatory Authorities

See [Create Regulatory Authorities](https://help.salesforce.com/s/articleView?id=ind.psc_create_regulatory_authority.htm&release=264.0.0&type=5 "Create records to represent the agencies and departments that have the authority to issue licenses and permits in Public Sector.").

## Set Field Level Security for Regulatory Code Violations

Enable read and edit access on the Assessment Response and Assessment Context fields on the Regulatory Code Violation object. See [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

## (Optional) Set Up Hierarchical View

Give inspectors quick access to records that relate to the accounts, applications, or complaints that they’re investigating. Hierarchical View is a Lightning web component that provides a structured, cascading view of related records so that you don’t have to navigate through successive tabs. For example, set up the Hierarchical View component on business license applications or public complaints to see related visits, code violations, and enforcement actions.

See [Give Reviewers a Unified View of a Business or Applicant’s Records](https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_view_setup_unified_view.htm&release=264.0.0&type=5 "Give users a complete view into the records that are related to a license or permit application, a public complaint, or an account by using the Hierarchical View component.").

After completing these tasks, configure regulatory codes, assessment indicators, inspection type and violation types, and other inspection entities. If you’re using Dynamic Assessments to conduct onsite inspections, set up inspections before you set up Dynamic Assessments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note In addition to manually creating records for regulatory codes and other inspections entities, you can speed the work by bulk-importing data. Use Data Loader to read, extract, and load data from CSV files or from a database connection.

#### See Also

- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [About Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US)