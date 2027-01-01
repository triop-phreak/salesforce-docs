---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e50393dec60078dd35c9a5e8aedcbbd0218b626a3bbf6fa9bce72d8c15234e17
title: Update Metric Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_update_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_update_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d11a5eab7833784bdb8b62cf035ff56856d00d45133cf47459d57a5bee00026
description: Security Center automatically updates data one time per day. If you want to update data more frequently, you can update most metrics on demand.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Update Metric Data

Security Center automatically updates data one time per day. If you want to update data more frequently, you can update most metrics on demand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118662e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118662e69 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118662e69 ">View Security Center Pages</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Security Center takes a scheduled snapshot of data one time per day. The process can take a few hours to complete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For Developer Edition orgs, assign at least one user with the Manage Security Center permission to collect metrics.

Security Center Daily Update Schedule  
| Instance Region | Update Time |
| --- | --- |
| NA | 8 am GMT |
| CS | 8 am GMT |
| AP | 4 pm GMT |
| EU | 11 pm GMT |
| UM | 11 pm GMT |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can also update individual metrics on-demand one time per hour. Health Check is automatically updated hourly.

1. In the Security Center app, navigate to a metric detail page.
2. Click **Update Data**.
    
    Status lines show the time that the last update was initiated and how many tenants reported data.
3. At any time during an update, click the **tenant reporting** status link to see a list of tenants supplying updated information.
4. To view new data during and after an update, refresh the page.

Keep this information in mind when you update Security Center data.

- Metric updates made in a parent tenant also update the same metric data in all of that parent’s child tenants, and vice versa.
- As a service protection, you can update data one time per hour.