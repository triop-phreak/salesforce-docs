---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db58958262ec826381c8f56560ed18552e997e327506f9c3847ea49f137e0d92
title: Customize Asset Links with Tracker Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_customize_asset_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_customize_asset_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0055400ed2659009e53e499bd8b931677a87dc40d579350d68a8af737eb70ec7
description: Asset links use your primary tracker domain by default, but you can customize them with any validated tracker domain. Custom asset links are available for all assets except for non-template emails.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Customize Asset Links with Tracker Domains

Asset links use your primary tracker domain by default, but you can customize them with any validated tracker domain. Custom asset links are available for all assets except for non-template emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12589e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12589e56 ">Edit marketing assets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12589e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note To use this feature, you must have at least one validated tracker domain. If you don’t have any tracker domains, asset links use the default domain go.pardot.com

1. Open the asset that you want to edit.
2. Select a tracker domain for the asset from the dropdown.
3. Save the asset.

#### See Also

- [Visitor Tracking for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_parent.htm&release=264.0.0&type=5 "To collect activity data and give visitors a seamless experience, set up tracker domains and add Account Engagement tracking code to your web pages. When you create marketing assets, you can choose which tracker domain you want to use for vanity URLs and link rewriting.")