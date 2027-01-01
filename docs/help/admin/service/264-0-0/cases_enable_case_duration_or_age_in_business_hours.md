---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a6d89e533f2a7654d90cc5f90230f431bcda1211cbcead8573897e3b3c75c37
title: Improve Case Tracking and Reporting by Enabling Business Hours Age in Case Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_enable_case_duration_or_age_in_business_hours.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_enable_case_duration_or_age_in_business_hours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba4f9f76fa2ed0b1a03fde0f9d76d1d564ba926bc497cb86c5ccd354ee59b81
description: Manage escalations and set realistic milestones by enabling Business Hours Age in Case reports. Business Hours Age helps in the accurate tracking of the age of a case. It helps calculate the age of a case based on your business hours and not based on the number of calendar days.
products:
  - Service Cloud
release: "264"
---
# Improve Case Tracking and Reporting by Enabling Business Hours Age in Case Report

Manage escalations and set realistic milestones by enabling Business Hours Age in Case reports. Business Hours Age helps in the accurate tracking of the age of a case. It helps calculate the age of a case based on your business hours and not based on the number of calendar days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50400e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50400e62 ">To set up cases for Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50400e62 ">
              <p>Manage Cases</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Enable the Business Hours Age feature to expose the Business Hours field on applicable case objects and reports.

1. From **Setup**, enter and select **Business Hours**.
2. Set your working hours. For Business Hours Age to work, your working hours must be less than 24 hours.
3. Click **Activate**.
4. Select the Make Business Hours Default checkbox, and save your work.
5. Go to the case report you want to track Business Hours Age for and click **Edit**.
6. Enter and select **Business Hours Age** as a value in columns, then save the case report.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note
    
    - The Business Hours Age field won't be available for custom report types built on a case object or for any other objects even after enabling the Case Duration or Age in Business Hours feature.
    - If a user can't use the Closed Date/Time field because of field-level security or field accessibility, then this field won't be available.
    - The Business Hours field is a reporting field that is not editable at the record level and can't be used as a filter or bucket field on a report.
    - The regular Age field will still be visible in Case object reports even after enabling the Case Duration or Age in Business Hours feature.