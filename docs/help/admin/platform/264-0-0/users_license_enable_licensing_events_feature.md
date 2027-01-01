---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62520e01141b44d499d6ffdccb17d46620032d8a16ea7f23265ec9e8f1119c83
title: Enable the Licensing Events Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_enable_licensing_events_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_enable_licensing_events_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3e10452b3bb35320baee44645a51b4c1297ca8966c1d1da871dca1f7c7be169
description: Control when licensing events occur by specifying peak business hours and heavy traffic periods to optimize licensing event timing.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Enable the Licensing Events Feature

Control when licensing events occur by specifying peak business hours and heavy traffic periods to optimize licensing event timing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions</td></tr></tbody></table>

1. Create a permission set for the `ManageOnDemandProvisioning` user perm.
2. Decide which users set the blockout hours and dates for your org. Add those users to the `ManageOnDemandProvisioning` permission set, including yourself.
3. To make the feature available for users in the `ManageOnDemandProvisioning` perm set, go to the **Setup** | **Company Settings** | **Licensing Events** page and use the toggle to turn on **Licensing Events**.
    
    ![Enable the Licensing Events](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/enable_licensing_events.png)