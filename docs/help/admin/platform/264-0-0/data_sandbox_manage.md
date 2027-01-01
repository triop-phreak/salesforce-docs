---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7569d8a0764caf3b0e377ba22d2043b0b480e18ab26047a37ffbc2b1409d2f8
title: Manage Your Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e53dbd291994cd768cd5b0ec6f737d6814ff80d124cd87019e2dd85e51b6c74
description: In Setup, enter Sandboxes in the Quick Find box, then select Sandboxes. Sandboxes displays the available sandboxes that you purchased and a list of your sandboxes in use.
products:
  - Salesforce Platform
release: "264"
---
# Manage Your Sandboxes

In Setup, enter Sandboxes in the Quick Find box, then select **Sandboxes**. Sandboxes displays the available sandboxes that you purchased and a list of your sandboxes in use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3432e82">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3432e82 ">To view a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3432e82 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3432e82 ">To create, refresh, activate, and delete a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3432e82 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
            sandbox types)</td>

        </tr>
      </tbody>
    </table>

- **[Sandbox Action and Status Reference](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_status.htm&release=264.0.0&type=5)**  
    Access the list of your sandboxes from the Sandbox Setup page. Each entry shows the status of the sandbox and the actions that you can take.
- **[Sandbox License Compliance](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_license_compliance.htm&release=264.0.0&type=5)**  
    When you exceed your sandbox allocations, we lock the appropriate number of sandboxes to restore your license compliance, starting with the least recently used sandboxes. After you meet compliance, locked sandboxes are unlocked.
- **[Unlock a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_licenses.htm&release=264.0.0&type=5)**  
    Sandboxes are licensed separately from the Salesforce service and are subject to restrictions. When your sandbox licenses expire, Salesforce decreases the count of available sandbox licenses for the selected sandbox type.
- **[Manage Your Sandboxes Programmatically](https://help.salesforce.com/s/articleView?id=platform.deploy_sandboxes_programmatically.htm&release=264.0.0&type=5)**  
    Use Salesforce CLI to authorize in to, create, and clone sandboxes. Traditionally, admins create and manage sandboxes through the Setup UI. But we realize that many admins and developers want the ability to create and manage their development and testing environments programmatically, and to automate their CI processes. Salesforce CLI enables you to do both.
- **[Sandbox Login Troubleshooting](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_why_user_frozen.htm&release=264.0.0&type=5)**  
    Learn how to troubleshoot the most common reasons why users can’t log in to a sandbox.
- **[Inactive User Freezing](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_inactive_user_freezing.htm&release=264.0.0&type=5)**  
    Users who haven’t logged in to a Developer or Developer Pro sandbox within the first 60 days based on the time the user was created are frozen. This feature can’t be disabled.
- **[Inactive Sandbox Expiration](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_inactive_sandbox_expiration.htm&release=264.0.0&type=5)**  
    To better utilize capacity and support growth, we perform a routine cleanup of inactive sandboxes. A sandbox is considered inactive and eligible for deletion if it hasn’t been accessed for 180 days.