---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d1e5659984cad9263b6c33ec64085e73bc378f6c55d5943be120276d1abba40
title: Create Configuration Item Tag
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_citags_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_citags_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba3073602b0696b85b61f3b7acc9855c28788a08d9ebea3d9545cf095ffd580a
description: Create a configuration item (CI) tag to classify CIs and improve search and filtering across CMDB records, lists, and workflows . Use tags to represent operational, business, or environment-specific metadata on a CI record.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create Configuration Item Tag

Create a configuration item (CI) tag to classify CIs and improve search and filtering across CMDB records, lists, and workflows . Use tags to represent operational, business, or environment-specific metadata on a CI record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67523e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67523e72 ">To create CI tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67523e72 ">IT Service Configuration Item Owner</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Configuration Items**, and then select **All Configuration Items**.
3. Select the CI where you want to add a tag.
4. On the CI record page, click **New CI Tag** in the **Configuration Item Tags** section.
5. Complete the fields:
    
    | Field | Description |
    | --- | --- |
    | Name | Name of the CI tag. For example, `Environment`. |
    | Value | Value associated with the tag. Values appear after the tag name. For example, `Environment:Prod`. To add multiple values for a tag, click **Add Value**. |
    | Description | Optional description for the CI tag. |
6. Click **Save**.

You can use the Search field in the **Configuration Item Tags** section to associate the tags to the CI record.

![Configuration Item Tags section on a CI record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_cmdb_citags.png)

After you create CI tags, you can search and filter related configuration items more efficiently across CMDB records, lists, and workflows.