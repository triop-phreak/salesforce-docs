---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 921ae731f1b4de25694d0e82f117847386a337985d7e701b6e177ceddfd32116
title: Publish Territory Updates to Specific Fields in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_alignments_publish_to_salesforce_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_alignments_publish_to_salesforce_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5aef6f8aa675f5df28c24876a858e993694120bf4a98237b7666c9b9e878d4
description: Populate Salesforce fields with updated territory data from Territory Planning. Most commonly, you update Salesforce fields that correspond with the records you import for your datasets.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Publish Territory Updates to Specific Fields in Salesforce

Populate Salesforce fields with updated territory data from Territory Planning. Most commonly, you update Salesforce fields that correspond with the records you import for your datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92816e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92816e69 ">To publish alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92816e69 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, you create a dataset that includes Salesforce accounts. You then optimize focuses in Territory Planning, which updates account owners for many of your accounts. So you publish those updates to your account records in Salesforce.

1. From the map, click **Publish**.
    
    ![Publish option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_1.png)
2. Select **Salesforce Fields**, and click **Next**.
    
    ![Option for publishing to Salesforce fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_to_salesforce_fields_1.png)
3. Set the publish scope to **Focus**. Under Add Object, select the unit that you want to publish, such as **Accounts in the USA**.
4. Select the target Salesforce object, such as **Account**.
5. Select the source field that you want to publish and its corresponding Salesforce field that you want to update.
    
    For example, you want the owner identifications for accounts in Salesforce to reflect the updated owner identifications in Territory Planning, so you select **Owner Id** for the source and target fields.
    
    ![Settings for publishing account owner updates to Salesforce account records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_to_salesforce_fields_2.png)
6. Click **Next**. Review your changes, then publish them. If any data fails to publish, download the log file, fix the errors, and publish again.