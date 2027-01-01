---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e50a4cc53c0a2b8104ae547ad0db8cb6b6347dcd32eb51205e542903d6524b8
title: Consolidate Job Application Data and Job Opening Data in Searchable Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_consolidate_data_for_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_consolidate_data_for_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba2e83f57a63241afd2d165a5936d38b048ca6209e893a2a7273c07ce49c52fc
description: Set up Data Processing Engine definitions to collate job application data in the Job Application Searchable Field object and to collate the job opening data in the Job Posting Searchable Field object.
products:
  - Public Sector
release: "264"
---
# Consolidate Job Application Data and Job Opening Data in Searchable Objects

Set up Data Processing Engine definitions to collate job application data in the Job Application Searchable Field object and to collate the job opening data in the Job Posting Searchable Field object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Clone and Activate the Data Processing Engine Definitions for Job Application Search and Job Posting Search

Public Sector includes Data Processing Engine definition templates for Job Application Search and Job Posting Search. To collate data from multiple objects in your org for Job Application Search and Job Posting Search, make copies of the Data Processing Engine definition templates and activate them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25453e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e84 ">To clone and activate a Data Processing Engine definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e84 ">
                <p style="margin-bottom:0;">Customize Application AND Modify All Data</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e84 ">To access the Talent Recruitment Management objects that the Data Processing Engine
                definition uses:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e84 ">Talent Recruitment Management Specialist Access</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Click **Aggregate Job Application Details for Search**.
3. Click ![save-as or delete-menu, down-pointing-arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then click **Save As**.
4. Enter a name for the new definition, and then save your changes.
    
    If the Data Processing Engine definition uses objects or fields that you can’t access, you can’t save it. Give yourself the required permissions to access the objects and modify field-level security to access the fields. Also, make the same permission and field-level security changes for the Analytics Cloud Integration User profile to prevent errors when you activate the definition.
5. To activate the definition, click **Activate**.
6. Similarly, save and activate a copy of the Data Processing Engine definition template called Aggregate Job Posting Details for Search.

## Associate the Data Processing Engine Definition with the Searchable Object Configuration

Configure the searchable object configurations to use the Data Processing Engine definitions that you activated for Job Application Search and Job Posting Search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25453e205">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e205 ">To create or edit a searchable object configuration:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e205 ">
                <p dir="ltr">View Setup and Configuration</p>
                <p dir="ltr">AND</p>
                <p dir="ltr">Criteria-Based Search and Filter</p>
                <p dir="ltr">AND</p>
                <p style="margin-bottom:0;" dir="ltr">Talent Recruitment Management Specialist Access</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e205 ">To access the Talent Recruitment Management objects that the Data Processing Engine
                definition uses:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e205 ">Talent Recruitment Management Specialist Access</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Criteria, then select **Criteria-Based Search and Filter**.
2. On the Searchable Configuration tab, click **Job Application Searchable Object**.
3. Click **Edit**.
4. For Data Synchronization Job, select the Data Processing Engine definition that you cloned from Aggregate Job Application Details for Search.
5. Save your changes.
6. Similarly, associate the Data Processing Engine definition that you cloned from Aggregate Job Posting Details for Search, with the Job Posting Searchable Object configuration.

## Create Flows to Regularly Run the Data Processing Engine Definitions

Create scheduled flows to regularly run your Data Processing Engine definitions and keep the data in the Job Application Searchable Field and Job Application Posting Field objects current.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25453e327">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e327 ">To create a schedule-triggered flow:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e327 ">Manage Flows</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e327 ">To run a Data Processing Engine definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e327 ">
                <p dir="ltr">Customize Application</p>
                <p dir="ltr">AND</p>
                <p dir="ltr">Modify All Data</p>
                <p dir="ltr">AND</p>
                <p style="margin-bottom:0;" dir="ltr">Data Pipelines Base User</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, and then click **Next**.
4. Select **Schedule-Triggered Flow**, and then click **Create**.
5. Enter a start date, start time, and frequency, and then close the window.
6. Add the **Action** element to the canvas.
7. In Category, select **Data Processing Engine**, and then search for and select your Data Processing Engine definition for job application search.
8. Enter a label and an API name for the action, and then close the window.
9. Save and activate your flow.
    
    The definition runs on the schedule you set. Track its progress and status by using Monitor Workflow Services.
10. Similarly, create a schedule-triggered flow that runs your Data Processing Engine definition for Job Posting Search.