---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07bd0c463b7e085b4889297991b8d2654dc334ebf112aa321a6d3f67abfe992e
title: Add Data to the Searchable Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_collate_data_in_searchable_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_collate_data_in_searchable_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1017cdb8da64a66c943055c50a07f41f4e5330c1aca457030682983c0cedf69
description: Set up a Data Processing Engine definition to collate the data in the searchable object Benefit Provider Searchable Field.
products:
  - Public Sector
release: "264"
---
# Add Data to the Searchable Object

Set up a Data Processing Engine definition to collate the data in the searchable object Benefit Provider Searchable Field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Clone and Activate the Data Processing Engine Definition for Provider Search

Public Sector includes a template Data Processing Engine definition for Provider Search. To collate data from multiple objects in your org for Provider Search, save a copy of the template Data Processing Engine definition and activate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12252e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e84 ">To clone and activate a Data Processing Engine definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e84 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Modify All Data</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e84 ">To access the Provider Management objects that the Data Processing Engine definition
                uses:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e84 ">
                <p>Criteria-Based Search and Filter</p>
                <p>AND</p>
                <p>Program and Benefit Management Access</p>
                <p>AND</p>
                <p>Provider Management Access</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Public Sector Access</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Click **Upsert Benefit Provider Searchable Field Records**.
3. Click ![save-as or delete-menu, down-pointing-arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then click **Save As**.
4. Enter a name for the new definition, and then click **Save**.
    
    If the Data Processing Engine definition uses objects or fields that you can’t access, you can’t save it. Give yourself the required permissions to access the objects and modify field-level security to access the fields. Also, make the same permission and field-level security changes for the Analytics Cloud Integration User profile to prevent errors when you activate the definition.
5. To activate the definition, click **Activate**.

## Associate the Data Processing Engine Definition with Your Searchable Object Configuration

Configure your searchable object configuration to use your Data Processing Engine definition to collate and add provider information to the Benefit Provider Searchable Field object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12252e229">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e229 ">To create or edit a searchable object configuration:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e229 ">
                <p>View Setup and Configuration</p>
                <p>AND</p>
                <p>Criteria-Based Search and Filter</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Provider Management Access</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Criteria, then select **Criteria-Based Search and Filter**.
2. To create a searchable object configuration, on the Searchable Object Configuration tab, click **New**.
    1. Enter a name for the configuration.
        
        The API Name field is automatically populated.
    2. For Searchable Object, search for and select Benefit Provider Searchable Field.
    3. Enter a description.
    4. For Data Synchronization Job, select the Data Processing Engine definition that you cloned from Upsert Benefit Provider Searchable Field Records.
    5. Save your changes.
3. To edit a searchable object configuration, on the Searchable Configuration tab, click the configuration name.
    
    - **Benefit Provider Searchable Object**
    - **Provider Search Searchable Object Configuration**
    
    1. Click **Edit**.
    2. For Data Synchronization Job, select the Data Processing Engine definition that you cloned from Upsert Benefit Provider Searchable Field Records.
    3. Save your changes.

## Create a Flow to Regularly Run the Provider Search Data Processing Engine Definition

Create a scheduled flow to regularly run your provider search Data Processing Engine definition and keep the data in the Benefit Provider Searchable Field object current so that caseworkers get accurate search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12252e395">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e395 ">To create a business automation flow:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e395 ">Manage Flows</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e395 ">To run a Data Processing Engine definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12252e395 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p>Modify All Data</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Data Pipelines Base User</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch** and then click **Next**.
4. In the New Flow window, select **Schedule-Triggered Flow**, and then click **Create**.
5. In the Set a Schedule window, enter a start date, start time, and frequency.
6. Add the Action element to the canvas.
    1. In the canvas, click ![plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/flow_builder_new_plus_sign_icon.png).
    2. Select **Action**.
7. For Category, select **Data Processing Engine**, and then search for and select your Data Processing Engine definition.
8. Enter a Label and an API Name for the action.
9. Save and activate your flow.
    
    The definition runs on the schedule you set. Track its progress and status by using Monitor Workflow Services.