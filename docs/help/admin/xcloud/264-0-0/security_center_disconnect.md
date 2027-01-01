---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2f654660db9044cf19ce5c8ec82b9f8b3114c5b4a9560c8882a2b09c4cd927e
title: Disconnect a Child Tenant from a Parent Tenant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_disconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_disconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bd15c5118c5d28f94b9a4e0f1251af4ccb6a98d66015d51d7efa82ff4710028
description: Sometimes you want to view a child tenant's data in a different parent tenant or stop viewing metrics from a child tenant. You can disconnect a child tenant from a parent tenant at any time. Disconnected child tenant data is retained, and visible when the child tenant is reconnected to a parent tenant.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Disconnect a Child Tenant from a Parent Tenant

Sometimes you want to view a child tenant's data in a different parent tenant or stop viewing metrics from a child tenant. You can disconnect a child tenant from a parent tenant at any time. Disconnected child tenant data is retained, and visible when the child tenant is reconnected to a parent tenant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197905e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197905e69 ">To view Security Center pages and manage app
              configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197905e69 ">Manage Security Center</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Disconnecting a child tenant from a parent tenant affects your ability to view metric data.

- When you disconnect all child tenants from a parent tenant, the aggregate data in that parent tenant’s dashboards and collected data is no longer visible.
- To view data from a disconnected child tenant, reconnect it to any parent tenant. For example, a child tenant called Human Resources is disconnected from one parent tenant and connected to another parent tenant. The data for the Human Resources child tenant appears in the second parent tenant.

1. In a parent tenant, click the **Connected Tenants** tab.
2. Find the child tenant you want to disconnect, and click **Disconnect**.
    
    The Connected Tenants page updates and lists only the remaining child tenants. Security Center retains existing data from the disconnected child tenant in the background, but that data is no longer visible in the parent tenant.