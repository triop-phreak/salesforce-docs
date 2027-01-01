---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 819179a071c887477528aed03b98e3e609c5f39a036f0c182cdc33ae5a9ecc66
title: Embed Enhanced Analytics for Healthcare Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enhanced_analytics_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enhanced_analytics_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2fa612257f9cb7294202b90cc59e489e9abb8fe8a1c78eaec3a5910b8524c9a
description: The Enhanced Analytics for Healthcare app includes dashboards that Salesforce admins can embed in specific Lightning Experience pages.
products:
  - Health
release: "264"
---
# Embed Enhanced Analytics for Healthcare Dashboards

The Enhanced Analytics for Healthcare app includes dashboards that Salesforce admins can embed in specific Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud
                with the Revenue Intelligence for Health or CRM Analytics for Health Cloud add-on
                license.</p>
            </td>

          </tr>
        </tbody>
      </table>

 
| Dashboard | Is Auto Embedded? |
| --- | --- |
| My Care Requests - UM Nurse | No |
| My Care Requests - UM Provider | No |
| My Care Requests - UM Intake Specialist | No |
| My Care Requests - UM Approval Rate | No |
| Care Plan Management Dashboard | No |
| Care Management - Care Plan Statistics | No |
| Care Management - My Statistics | No |
| Care Management - Task Completion Trend | No |
| Home Health - Insights for Scheduler | Yes |
| Home Health - Care Resource | Yes |
| Referral Analytics | Yes |

To embed the My Care Requests - UM Approval Rate dashboard on the Case Record page, use the string:

```
{"datasets":{"Utilization_Management":[{"fields":["Id"],"filter":
{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}} 
```

For general instructions on embedding the dashboards, see [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US).