---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8378aa703d6b3e645d965e3c460ace8b9185172543e4d18c0c18b144c731b50
title: Set a Primary Key and Category for a Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_dlo_primary_key_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_dlo_primary_key_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5b0cd366c9f312e9b0368c902bc98f57dfee58ec8b8754eccc443e95508549e
description: Review and customize the primary key and category of a data lake object (DLO) as you create it from a Salesforce data connection in Tableau Next. By default, the category is set to Other.
products:
  - Tableau Next
release: "264"
---
# Set a Primary Key and Category for a Data Lake Object

Review and customize the primary key and category of a data lake object (DLO) as you create it from a Salesforce data connection in Tableau Next. By default, the category is set to Other.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32375e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32375e56 ">To connect data to Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32375e56 ">Tableau Unmetered Consumer or Tableau Next Consumer Self-Service permission set and
              Data Cloud User permission set</td>

          </tr>
        </tbody>
      </table>

1. In Tableau Next, click **+Add**, click **Data**, and then select a workspace.
2. Select the Salesforce object to use as the source for the DLO.
3. Click **Create Data Lake Object**.
4. Edit the metadata and the primary key.
    1. Primary key: In the Create DLO dialog box, you can set the primary key in either of two ways.
        
        - **Edit the metadata and primary key section**: For source objects with an existing primary key, the field is locked as read-only. For objects without a defined primary key, modify the default value if required. You can select only one column as the primary key with this method.
        - **Edit the data object link**: Click **Edit Data Object**. Each source object opens in a separate tab. On the tab, find the **Field Name** column and set its **Field Use** to **Primary Key**. You can set multiple fields as the primary key with this method.
    2. Category: Change the default selection (Other) to the category that best describes your data model.
        
        - **Engagement**: Event Time is required. Select a timestamp or date/time field.
        - **Profile or Other**: Event Time is disabled.
            
            ![DLO Primary Key and Category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_primary_key_category.png)
5. Click **Update Metadata**.
6. Click **Create**.