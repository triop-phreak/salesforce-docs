---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fdc12d9c9149dd71870a5a938f1fc48fd1dba664e8ea6641c2d5c7a69b15791
title: Update Tracker Domains for First-Party Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_first_party_cookie_tracking_update_tracker_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_tracking_update_tracker_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe6c35705dc089be59f70633d89ae7ab48c0df37a9f0a33542212f294fd64a6
description: First-party tracking requires that tracker domains have a default campaign. After you enable first-party tracking, add a default campaign to existing tracker domains.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Update Tracker Domains for First-Party Tracking

First-party tracking requires that tracker domains have a default campaign. After you enable first-party tracking, add a default campaign to existing tracker domains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60225e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60225e39 ">To update tracker domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60225e39 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. Edit the tracker domain.
3. Choose a default campaign.
4. Click **Update Tracker Domain**.

Repeat this task for every tracker domain you want to use with first-party tracking.