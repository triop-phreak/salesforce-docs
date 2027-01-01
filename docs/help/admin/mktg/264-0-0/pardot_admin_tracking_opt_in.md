---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c3f13bfc2230cfce223a17a7305740e315c7f289dcca1fdd5adbd1ae8300c8c
title: Control Tracking Opt-In Preferences in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_tracking_opt_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracking_opt_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b971f5be6afc334f18a55f74f350249b718ea9dbafeae6ae57f3b6fa3c5fb3a1
description: You can request that visitors opt in to tracking. When tracking opt-in is enabled, new visitors are asked to consent to tracking cookies. The message doesn’t appear again unless they clear their cookies. If a prospect hasn’t opted in, page views and form views aren’t tracked. Email link clicks and form submissions still appear in their activity history.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Control Tracking Opt-In Preferences in Account Engagement

You can request that visitors opt in to tracking. When tracking opt-in is enabled, new visitors are asked to consent to tracking cookies. The message doesn’t appear again unless they clear their cookies. If a prospect hasn’t opted in, page views and form views aren’t tracked. Email link clicks and form submissions still appear in their activity history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68188e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68188e58 ">To edit tracking opt-in preferences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68188e58 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note This setting is enabled by default in business units created after February 13, 2023.

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. Click **Edit Tracking Opt-In Preferences**.
3. (Optional) Edit the message and styles. Styles use CSS attributes.
4. Choose your tracking options.
    
    To disable the opt-in banner, select **Request opt-in if visitor comes from specific countries** but don’t select any countries.
5. Save your changes.