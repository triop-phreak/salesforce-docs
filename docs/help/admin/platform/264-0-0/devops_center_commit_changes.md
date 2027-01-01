---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfeb52a4acb74cc3eb5228de6b0c14263fe0851cb223949155824bd36deed938
title: Commit Changes to Source Repository
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_commit_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_commit_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fbf84a7e4f7244e7b13a6757f4e79cc344f93c26c162c3bb8ce5fa23a4484b7
description: Commit changes to your source repository directly from the Change Management tab. After you make the changes, decide which changes to include for the work item and commit them to the Lifecycle Center project’s source control repository.
products:
  - Salesforce Platform
release: "264"
---
# Commit Changes to Source Repository

Commit changes to your source repository directly from the Change Management tab. After you make the changes, decide which changes to include for the work item and commit them to the Lifecycle Center project’s source control repository.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4056e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e78 ">To commit changes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e78 ">Customize Application in your development org</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e78 ">To commit changes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e78 ">Lifecycle Center User in Lifecycle Center Hub org</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Exclude Metadata with the .forceignore File](https://help.salesforce.com/s/articleView?id=platform.devops_center_exclude_metadata_with_forceignore.htm&release=264.0.0&type=5 "Use the .forceignore file to exclude files or metadata types that you don’t want to commit to the source control or deploy to the target org in your release pipeline. This file makes sure that DX Inspector and Lifecycle Center don’t push or pull unnecessary files, such as IDE configuration files, local test data, or specific profiles, from the development environment.")
- [Data Commit and Deployment](https://help.salesforce.com/s/articleView?id=platform.devops_center_data_deployment.htm&release=264.0.0&type=5 "Maintain data integrity and keep dependencies intact by moving metadata and data together in a single work item. In Lifecycle Center, you can move configuration data between environments using the same commit and deploy flow that you use for metadata.")

## Connect to Lifecycle Center

Connect your development environment (sandbox, scratch org, or Developer Edition org) to your Lifecycle Center project.

Make sure that Lifecycle Center is accessible from the App Launcher. See [Access Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_enable_for_users.htm&release=264.0.0&type=5 "Lifecycle Center is enabled by default in your Salesforce org, so you don't have to turn it on. You can open it directly from the App Launcher. The first time you open it, accept the DX Tools terms and conditions.").

1. Log in to your sandbox, scratch org, or Developer Edition org.
2. Click ![DX Inspector icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/dx_inspector_icon.png) on DX Inspector to open the DX Inspector panel.
3. From the DX Inspector panel, open the **Change Management** tab.
4. Click ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dropdown_icon.png), and then select **Connect Lifecycle Center**.
    
    This action authenticates the connection to the Lifecycle Center source repository. On successful authentication, all uncommitted changes are listed.

## Select Metadata to Commit

Metadata defines the structure of your Salesforce org, such as custom objects, fields, and layouts.

If there are no work items, [create a work item](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_create.htm&language=en_US) in DX Inspector or Lifecycle Center.

1. On the Metadata tab, select the metadata files to commit.
2. (Optional) Add metadata manually. See [Add Metadata Manually](https://help.salesforce.com/s/articleView?id=platform.devops_center_add_metadata.htm&release=264.0.0&type=5 "The Change Management tab uses source tracking to automatically track metadata files in your org. However, when you require flexibility to include additional metadata files that source tracking hasn’t pulled automatically, you can add metadata manually.").
3. (Optional) To view relationships for a selected metadata component, click the down arrow ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dropdown_icon.png) icon, then select **View Dependencies...**.
    
    The Metadata Dependencies window shows the metadata relationship in a hierarchical tree.
    
    ![Metadata dependencies window showing all related metadata.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dx_metadata_dependencies.png)
4. (Optional) Select related metadata to include in the commit.

## Select Data Records to Commit

Configuration data includes the records that your app needs to run, such as custom settings and price book entries. Map these records with a unique External ID so Lifecycle Center identifies and matches them correctly in the target environment.

1. On the Data tab, find the data object that you want to commit.
2. In the data object row, click the down arrow (![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dropdown_icon.png)) icon, and then select **Select Associated Records...**.
3. To configure the selected object, complete these steps:
    
    1. Select a unique External ID to map records and prevent duplicates.
    2. (Optional) To include only specific fields, click **Edit Fields...**. By default, the required fields are selected.
    3. (Optional) To commit a subset of records, click **Add Filters**, and define your filter criteria.
    
    ![Configure Price Book object and select records to commit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dx_data_deployment.png)
4. Click **Select Related Objects**.
    
    Related parent and child objects are listed. Parent objects are selected by default.
5. On the Child Objects tab, select a unique External ID to map records and prevent duplicates.
    
    ![Window showing child objects that you can configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dx_select_child_object.png)
6. Select the records to commit, then click **Review Configuration.**
7. (Optional) In the data object row, click the down arrow ( ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dropdown_icon.png)) icon to download or remove the records.
8. Review the list of filtered records and click **Add**.

## Commit Metadata and Data

Committing changes links your selected metadata and data changes to a work item. Lifecycle Center stores committed changes in the repository branch created when the work item moved to the In Progress status.

1. On the Change Management tab, click **Commit Options…**.
2. Select a Lifecycle Center project. 
    
    ![Changes page, showing source-tracked, metadata changes in the org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dx_commit_changes.png)
    
    Only work items in the project with the statuses In Progress, In Review, and Ready to Promote appears.
3. Select a work item, and then click **Next**.
4. Add a commit comment that clearly describes the changes.
    
    The comment helps in identifying your commit, especially when the work item has multiple commits.
5. Review your changes, and then click **Commit**.
    
    If you configured a .forceignore file, metadata listed in that file is excluded from the commit.

When a commit succeeds, create a change request in DX Inspector. If your commit fails, see [Stalled Commits](https://help.salesforce.com/s/articleView?id=platform.devops_center_commit_stalled.htm&language=en_US).