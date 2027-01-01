---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30d7639c87a9a7f21e04135d9ee3ad05eeebb5b82141845f84e21a0338c9b819
title: Restrict Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_restrict_sending.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_restrict_sending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7c886180be6f1a222f07ce22ff19c38efde818340e43d3b18e6c13fe3d08547
description: Prevent business users from temporarily using content, or retire content permanently.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Restrict Sending

Prevent business users from temporarily using content, or retire content permanently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5746e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5746e38 ">To restrict sending</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5746e38 ">Installed Package | DM Administrator License and Administrator permission (mcdm_15
              namespace).</td>

          </tr>
        </tbody>
      </table>

Considerations:

- You can restrict sending for Quick Send messages and for Campaigns.
- Restrict sending by using either the active flag or a date range.
- If business users try to choose a restricted message, they see a message that the Campaign or Quick Send message is no longer active.

To restrict sending, follow these steps:

1. From the App Launcher, find and select Distributed Marketing Administration.
2. From Restrict Sending, choose what you want to restrict and how. You can use an active flag or a date range.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example

Your organization promotes a holiday sale. The Campaign dates are October 15 to January 1. Use this feature to restrict business users from sending the content before or after these dates.