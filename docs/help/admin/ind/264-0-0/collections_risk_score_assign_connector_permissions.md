---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82680ea5424ea3f7375b5099170fc6c20775ccbf3d3d9670a8f819c2c0e46b25
title: Add Data Cloud Salesforce Connector Permissions for Collections Risk Score Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_risk_score_assign_connector_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_assign_connector_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eadfd15eedc68faa6020522a54ee4066c52ca25c328605b4dff4ee829820f2bb
description: To ingest objects and fields into Data 360, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Data Cloud Salesforce Connector Permissions for Collections Risk Score Predictions

To ingest objects and fields into Data 360, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14166e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14166e71 ">To configure Data Cloud Salesforce Connector permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14166e71 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select the Data Cloud Salesforce Connector permission set.
    
    The Data Cloud Salesforce Connector permission set is available only after you connect your org to Data 360. For deployed orgs that weren’t updated recently, the permission set is listed as Salesforce CDP Salesforce Connector Integration, Customer Data Platform Salesforce Connector Integration, or Customer 360 Audiences Salesforce Connector Integration.
3. From Apps, select **Object Settings**.
4. Select the object that you want to ingest into Data 360.
5. To change the object permissions, click **Edit**.
6. Enable the Read and View All Records permissions for these objects.
    
    | Object Name |
    | --- |
    | Account |
    | Contact |
    | Collection Plan |
    | Collection Plan Item |
    | Collection Plan Reason |
    | Financial Account |
    | Financial Account Party |
    | Party Financial Asset |
    | Financial Account Balance |
7. To enable the Set up and manage collections, and Manage Financial Services Standard Objects system permissions in the Data Cloud Salesforce Connector permission set, follow these steps:
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Select the Data Cloud Salesforce Connector permission set.
        
        The Data Cloud Salesforce Connector permission set is available only after you connect your org to Data 360. For deployed orgs that weren’t updated recently, the permission set is listed as Salesforce CDP Salesforce Connector Integration, Customer Data Platform Salesforce Connector Integration, or Customer 360 Audiences Salesforce Connector Integration.
    3. From Apps, select **System Permissions**.
    4. Enable Set up and manage collections, and Manage Financial Services Standard Objects system permissions.