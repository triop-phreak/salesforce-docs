---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea86d9309e7fff4829340a7f34e7697079c7461930261a6beb9a67c9ec0cf846
title: Designate a Parent Tenant in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_connect_tenant.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_connect_tenant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52180dc5c6e9f76f62d82d2f293cb16be787d260551a87a5c7d7a7fbd718224f
description: To see security information for multiple tenants, designate a parent tenant to show data collected from that parent tenant and all connected child tenants. You can disconnect child tenants at any time. And you can group parent and child tenants based on their security policies or regulations.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Designate a Parent Tenant in Security Center

To see security information for multiple tenants, designate a parent tenant to show data collected from that parent tenant and all connected child tenants. You can disconnect child tenants at any time. And you can group parent and child tenants based on their security policies or regulations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160036e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160036e69 ">To view Security Center pages and manage app configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160036e69 ">Manage Security Center (in parent and child tenants)</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160036e69 ">
              <p style="margin-bottom:0;">To complete the parent tenant and child tenant connection process:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160036e69 ">
              <p>API Enabled</p>
              <p>AND</p>
              <p>View Setup and Configuration</p>
              <p>AND </p>
              <p style="margin-bottom:0;">View Roles and Role Hierarchy</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Security Center is an application built on the Lightning Platform infrastructure. You can configure Security Center to copy customer data from a child tenant in one data center and then store the copied data in the parent tenant data center. You can connect child tenants in sandbox and production to a parent tenant in production. If a parent tenant is set up in a sandbox, you can only connect child tenants in sandboxes. Ensure that the Security Center license is enabled in parent and child tenants. The user permissions required are the only ones needed, and more sensitive permissions such as Modify All Data are not required. Contact your account team for assistance. Because Security Center surfaces sensitive information, we recommend that you enable multi-factor authentication for all Security Center users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The user and the user permissions are only necessary during the initial setup. After setup, they can be removed or the user can be deactivated, since Security Center relies on system processes to move data from the child tenant to the parent tenant.

1. From the App Launcher in the tenant where you want to view aggregated security data, select **Security Center**.
2. On the Connected Tenants tab, if the parent tenant is in production, click **Connect Production Environment** or **Connect Sandbox Environment**. If the parent tenant is in a sandbox, click **Connect Tenant**.
3. On the login screen, enter the credentials for the child tenant that you want to connect. Child tenant credentials must be for a user who has these permissions: Manage Security Center, API Enabled, View Setup and Configuration, plus View Roles and Role Hierarchy.
4. Click **Log In**.
5. Salesforce asks you to confirm your authenticated connection. Click **Allow**.
    
    The parent tenant is created and the Connected Tenant page shows the details of the child tenant that you added.
    
    The Security Center app updates data elsewhere in the app only one time per day. Expect to see data from parent and child tenants in the app after the next app update. To ensure that Security Center displays accurate data for all connected tenants, reconnect each sandbox after you refresh it.