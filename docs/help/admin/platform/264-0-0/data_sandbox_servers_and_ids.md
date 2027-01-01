---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e28752a2b10a3ff8c5dc2c433d8767551bb7d9aada7f80346694b2b5a428ba4
title: Servers and IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_servers_and_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_servers_and_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fe95e88fe0637509229e6841beef7655b707791bab0d4bba0b04698fd1a1531
description: Sandbox and production orgs have unique org IDs. The sandbox copy engine creates an org as part of each creation and refresh request.
products:
  - Salesforce Platform
release: "264"
---
# Servers and IDs

Sandbox and production orgs have unique org IDs. The sandbox copy engine creates an org as part of each creation and refresh request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15688e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15688e73 ">To view a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15688e73 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15688e73 ">To create, refresh, activate, and delete a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15688e73 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
            sandbox types)</td>

        </tr>
      </tbody>
    </table>

- The org ID of the sandbox changes each time it’s refreshed. In any place where a production org ID or a sandbox org ID is used, such as text values and metadata, Salesforce inserts the new sandbox org ID value.
    
    To find the ID of the org that you’re logged in to, from Setup, enter Company Information in the Quick Find box, then select **Company Information**. A script or process, such as a test script or Web-to-Lead, that depends on a “hard-coded” org ID must use the current ID for the sandbox. When you deploy your changes to a production org, update the scripts or processes with the production org ID.
- Salesforce creates sandbox orgs on several instances. When a sandbox is created or refreshed, Salesforce selects an instance for your sandbox. Sometimes, sandboxes appear on different instances and have different URLs.
- When data is copied to a sandbox, object IDs for records are copied. Object IDs are unique identifiers for all objects—the same as the [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/field_types.htm) in the developer API. After being copied, however, object IDs don’t synchronize between the production org and sandbox. The sandbox and its corresponding production org act as independent orgs. Object data (and corresponding object IDs) that are created in the production org after the sandbox is created or refreshed don’t synchronize into the sandbox. The sandbox has the same behavior—new objects that are created in the sandbox aren’t synchronized back to the production org.