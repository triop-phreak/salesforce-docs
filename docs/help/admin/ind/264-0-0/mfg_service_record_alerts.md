---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8dac779ef748f455f9fdc2c7f335802fb81ddade1fc57387c4dfa277fc2348a
title: Record Alerts for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_record_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_record_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37dd4e6c0fc1b9fd6e567a9b715b5e1703238482d4c3f17dea36113f2a272cc5
description: Keeps customer service reps and account managers informed about time-sensitive changes across partner, customer, asset, and other business records.
products:
  - Manufacturing
release: "264"
---
# Record Alerts for Manufacturing Cloud

Keeps customer service reps and account managers informed about time-sensitive changes across partner, customer, asset, and other business records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Use Case

Service reps and account managers monitor many assets, claims, cases, and agreements. Record Alerts surfaces important events, such as case escalations, warranty expirations, and sales-agreement renewals, with severity levels.

**Impact:** Give service reps and account managers timely alerts so they can prioritize urgent records and respond promptly.

## Key Features

Record Alerts surface time-sensitive changes so nothing urgent slips through:

- Broad object coverage: Create alerts for standard, custom, and external objects, and for data model objects in Data 360.
- Manual or integrated creation: Create record alerts manually, or generate them automatically through integration with external systems.
- Severity-based prioritization: Use severity levels to prioritize urgent records.
- Console-ready: Use Record Alerts in the Service Console for Manufacturing, Asset Service Console for Manufacturing, and other Lightning pages.

Here are some examples of record alerts you can configure in Manufacturing Cloud.

    
| Subject | Parent Record | Record Alert Category | What Record | Severity |
| --- | --- | --- | --- | --- |
| Annual checkup of the asset is upcoming | N/A (the data comes from Data Cloud) | Maintenance | Harry Christopher (Contact) | Warning |
| Total claimed amount exceeds US$1,000 | CL-01210 (Claim) | Warranties and Claims | Compactor CH31 (Asset) | Info |
| Non-compliance with the regulatory standards and norms | N/A (the data comes from external systems) | Product Health | Alternative Fueled Generator (Product) | Error |
| Manufactured the Alternative Fueled Generator GH6 asset | Alternative Fueled Generator GH6 Manufactured (Asset Milestone) | Asset Milestone | Rayler Parts (Account) | Info |
| New high priority case submitted | 03234242 (Case) | Case | James Butler (Contact) | Info |

To learn how to set up Record Alerts and create alerts from Salesforce objects, see [Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts.htm&language=en_US&type=5).