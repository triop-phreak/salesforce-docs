---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aac838e9029d54d2785cf3e011f6627191eb47e221a3f468b28314febe67e70
title: Deploy Metadata and Data to a Target Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/deploy_metadata_and_data_to_target_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.deploy_metadata_and_data_to_target_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 640ef526674f9efab48a273200bf35431085b8c68c31c1776eea8dd3177107a8
description: Move your metadata changes and configuration data from your current org to a target org.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Deploy Metadata and Data to a Target Org

Move your metadata changes and configuration data from your current org to a target org. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72880e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72880e78 ">To deploy metadata and configuration data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72880e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- Plan your deployment. See [Plan and Prepare for Deployment](https://help.salesforce.com/s/articleView?id=platform.plan_for_deployment.htm&release=264.0.0&type=5 "A successful deployment starts with a solid plan. To avoid conflicts or missing dependent metadata and configuration data during deployments, review these prerequisites, best practices, and limitations.")

From DX Inspector, go to the Change Management tab.

## Select Metadata to Deploy

1. On the Metadata tab, select the metadata files to deploy.
2. (Optional) To view relationships for a selected metadata component, click the down arrow ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png) icon, then select **View Dependencies...**.
    
    A window displays the metadata relationships in a hierarchical tree.
3. (Optional) Select related metadata to include in the deployment.

## Select Data Records to Migrate

1. On the Data tab, find the data object that you want to migrate.
2. In the data object row, click the down arrow (![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png) ) icon, and then select **Select Associated Records...**.
3. To configure the selected object, complete these steps:
    
    1. Select a unique External ID to map records and prevent duplicates.
    2. (Optional) To include only specific fields, click **Edit Fields**. By default, the required fields are selected.
    3. (Optional) To migrate a subset of records, click **Add Filters** and define your filter criteria.
    
    ![Define external ID, filters, and fields for data deployment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dx_deploy_data.png)
4. Click **Select Related Objects**.
    
    Related parent and child objects are listed. Parent objects are selected by default.
5. On the Child Objects tab, select a unique External ID to map records and prevent duplicates.
    
    ![Child objects tab for the Price Book standard object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dx_deploy_child_object.png)
6. Select the records to migrate, then click **Review Configuration.**
7. (Optional) In the data object row, click the down arrow ( ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png)) icon to download or remove the records.
8. Review the list of filtered records and click **Add**.

## Deploy Metadata and Data

1. On the Change Management tab, click **Deploy Options...**.
2. In the Deploy Changes window, select the target org.
    
    ![Deploy changes to a target org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dx_deploy_changes.png)
3. (Optional) If your target org isn’t listed, connect to a new org and authenticate.
4. Select one of these options:
    - If you’ve added all dependencies and are ready to proceed, click **Next**.
    - To view metadata relationships or add more dependencies, click **Check Dependencies**.
5. Review the deployment summary and click **Deploy**.