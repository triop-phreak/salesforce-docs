---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db33924f2dd0a675e276413a79b4b0d3857e9c8d25fa67bd3971d0c7d4ad5400
title: Track Knowledge Block Usage and Update Block Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_blocks_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_blocks_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e262fe799eac41032c1cb3a8b826ea14b8f00a9183421b7ee9811f9d9fbad10
description: Track a block's versions, see which articles use it, publish updates, and keep articles that reference the block up to date.
products:
  - Service Cloud
release: "264"
---
# Track Knowledge Block Usage and Update Block Content

Track a block's versions, see which articles use it, publish updates, and keep articles that reference the block up to date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190447e60">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190447e60 ">To manage knowledge block versions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190447e60 ">Knowledge User license</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190447e60 ">To create and edit articles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190447e60 ">
                <p>Manage Articles </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Create, Read, and Edit on the article
                  type</p>
              </td>

            </tr>
          </tbody>
        </table>

## View a Block's Versions and Usage

From the Knowledge Blocks app, open a block record to view its history and usage in the Related tab.

1. From the App Launcher, open **Knowledge Blocks**, and then open a block record.
2. Click the **Related** tab.
    
    Knowledge Block Versions
    
    Shows every version of the block, with its language, version number, and publishing status. Use this list to review the version history or open a specific version.
    
    Articles Using This Block
    
    Shows every article that references the block, with each article's publish status and language. Use this list to understand the impact of a change before you make it.

![The Knowledge Block details page showing the Knowledge Block Versions and Articles Using This Block related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_block_related_lists.png)

## Update a Block and Refresh Articles

You can edit a block version and the changes propagate to all articles that use it.

1. From the Knowledge Block Versions app or from the Knowledge Block Versions related list, open the block version you want to update.
2. If the version is a draft, click **Edit**. If the version is published, click **Edit as Draft** to create an editable copy.
3. Update the content and add a **Version Reason**.
4. Save your changes.
    
    - If Auto update articles is enabled for your block version, the update propagates to all articles that reference the block. Published articles move to Draft status for review and Draft articles are updated but stay in draft.
    - If Auto publish articles is enabled for your block version, all Published articles are republished automatically. Draft articles are updated but stay in draft.
5. To confirm the Auto update article results, check the version's Article Update Status related list on the Knowledge Block Versions app, where each article shows a status, such as Success, Failed, or Skipped.
6. To skip an article without updating it, select **Skip Article** from the Action menu.
    
    Skipped articles retain the previous block content and show a status of Skipped. To apply the update for skipped articles, open the article and update it manually.

If auto update fails for an article—for example, if updated content exceeds the article's character limit — you’ll see a status of Failed in the Article Update Status related list. You can try to update again by using the **Retry Update** option from the Action menu, up to three times. To update the article manually, open it from the list and make your changes.

![The Article Update Status related list showing the Retry Update Action menu option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_block_update_status_related_list.png)

## Manage the Version Lifecycle

From the Knowledge Block Versions app, manage the version with these actions.

- **Edit**. Change a draft version's content.
- **Publish Version**. Make a draft available for reuse.
- **Edit as Draft**. Create an editable draft from a published version.
- **Archive Version**. Retire a published version. Articles that use the archived version continue to show its content.
- **Delete**. Remove a version.

To analyze data related to Knowledge Blocks, you can set up a custom report. See [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US).