---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 897a49f85bb45d1021c5a697f116db514ea2da7f2813e5415c4d93c140b8b7ba
title: Add Metadata Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_add_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_add_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa05f6d44cb096bb19179e11810e13f8c9e94d7d5811fe74fbf13528e8b909c9
description: The Change Management tab uses source tracking to automatically track metadata files in your org. However, when you require flexibility to include additional metadata files that source tracking hasn’t pulled automatically, you can add metadata manually.
products:
  - Salesforce Platform
release: "264"
---
# Add Metadata Manually

The Change Management tab uses source tracking to automatically track metadata files in your org. However, when you require flexibility to include additional metadata files that source tracking hasn’t pulled automatically, you can add metadata manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23195e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23195e78 ">To add metadata manually:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23195e78 ">Customize Application in your development org</td>

          </tr>
        </tbody>
      </table>

Consider adding metadata manually for these cases.

- Source tracking doesn’t support the metadata file, so it isn’t listed on the Change Management tab. See [Metadata Coverage](https://developer.salesforce.com/docs/metadata-coverage) for the list of metadata types supported by source tracking.
- Your development environment is shared, and another teammate has already committed a file that you also want to include in your work item commit. If the metadata hasn’t changed in your environment since your teammate’s commit, it doesn’t automatically appear in your changes list.
- You want to commit files that were changed before source tracking was enabled in your environment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note You can’t manually add metadata that’s already on the Change Management tab, and the original operation type (CHANGE or ADD) remains unchanged.

1. From the DX Inspector panel, open the **Change Management** tab.
2. Click + .
    
    ![Add metadata window where you can add metadata manually](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dx_add_metadata.png)
3. Select a metadata type from the dropdown.
    
    Search by file name or last modified by to narrow your search results.
4. Select the metadata files that you want to add.
5. Click **Add**.

The file appears on the Change Management tab with the operation type MANUAL, ready for you to include in your next commit.