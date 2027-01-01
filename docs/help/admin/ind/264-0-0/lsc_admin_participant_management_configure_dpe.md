---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6d16577ac25870e62af7a2d8f1e3a1642ea3bb0bfd47ac1acf1526a8665870
title: Configure Data Processing Engine for Trial Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_configure_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_configure_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db2b5724044aaf533e331f03f64ae953e211a52cc2f842785320b34489643156
description: Use the Data Processing Engine definition in the Clinical Trial Search feature to populate data from multiple objects into a single Research Study Searchable Field. Before you enable this feature, configure the necessary licenses and permissions in your Salesforce org.
products:
  - Life Sciences
release: "264"
---
# Configure Data Processing Engine for Trial Search

Use the Data Processing Engine definition in the Clinical Trial Search feature to populate data from multiple objects into a single Research Study Searchable Field. Before you enable this feature, configure the necessary licenses and permissions in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229707e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229707e66 ">To enable Criteria-Based Search and Filter and Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229707e66 ">
              <p>Data Pipelines Base User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Criteria-Based Search and Filter permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229707e66 ">To run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229707e66 ">
              <p>Customize Application</p>
              <p>Modify All Data</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229707e66 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229707e66 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Before you execute the Data Processing Engine definition, set up all the necessary data: Care Programs, Care Program Details, Care Program Sites, and Locations.

1. Enable **Data Pipelines**. For more information, see [Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=sf.reference_data_processing_engine_requirements.htm&language=en_US).
2. Enable **Criteria Based Search & Filter**.
    
    For more information, see [Set Up Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_set_up.htm&type=5&language=en_US).
3. To open the Data Processing Engine definitions page, in Setup, find and select **Data Processing Engine**.
4. To open the built-in Data Processing Engine definition, click **Populate Research Study Searchable Field**.
    
    To configure or add new nodes, see [Configure a Data Processing Engine Node](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_a_node.htm&type=5&language=en_US).
5. To save the Data Processing Engine in your org with a custom name, click **Save As**.
6. Click **Activate** on the builder header.
    
    Before you execute the Data Processing Engine definition, set up all the necessary data (Care Programs, Care Program Details, Care Program Sites, Locations).
7. To execute the Data Processing Engine definition, click **Run Definition** on the builder header.
    
    Whenever you update the data in any records, you must run the data processing engine definition. Use a scheduled flow or directly run the definition from the builder to regularly synchronize the data in the Research Study Searchable Field.