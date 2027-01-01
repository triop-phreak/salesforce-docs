---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e8790741dcdca45561bb7b0792c0cea0ba84b798ac91c23f5475999cdabea4b
title: Override Blockout Hours or Dates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_licensing_override_blockout_hours_or_dates.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_licensing_override_blockout_hours_or_dates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc9d717aebd244e92fc93cb57621168d2edde0c0474f932efc318a51bee1bf9
description: If a licensing request comes in during a blockout period, Salesforce notifies you and you can override the blockout. For example, if you designate blockout hours from 9:00 AM to 5:00 PM, Salesforce downloads events during this time but doesn’t apply them until the blockout period ends. If you want to apply an event at 2:00 PM, you can override the blockout period.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Override Blockout Hours or Dates

If a licensing request comes in during a blockout period, Salesforce notifies you and you can override the blockout. For example, if you designate blockout hours from 9:00 AM to 5:00 PM, Salesforce downloads events during this time but doesn’t apply them until the blockout period ends. If you want to apply an event at 2:00 PM, you can override the blockout period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions</td></tr></tbody></table>

For example, to view contracts, a user needs the Read permission on contracts. To assign a given permission to a user, that user’s license (or licenses) must support the permission. Multiple licenses can support a single permission.

1. Go to the Licensing Event Activity grid manually or by clicking the licensing request notification found under the bell icon in the header.
2. Locate the event that you want to override. Click the dropdown menu at the end of the row, and select **Override**.
3. From the confirmation dialog, click **Override**.
    
    ![Override Blockout Hours or Dates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/override_blockout_hours_or_dates.png)