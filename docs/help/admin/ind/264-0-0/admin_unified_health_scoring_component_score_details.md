---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b064d055bff4cc7d4d21b49a6a380a6efe21b1ad7f2e822af778c32d7ae5d62f
title: Configure the Score Details for Unified Health Scoring Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_component_score_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_component_score_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb89e2f06451a2d4ed5a0239c511517395396b49338542a437e9f88987d20c8c
description: Place the Score Details for Unified Health Scoring component on an Account, Lead, or Contact record page. Then, configure the component to select the score category that sets its score context.
products:
  - Health
release: "264"
---
# Configure the Score Details for Unified Health Scoring Component

Place the Score Details for Unified Health Scoring component on an Account, Lead, or Contact record page. Then, configure the component to select the score category that sets its score context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130570e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130570e60 ">To update pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130570e60 ">
              <p>Health Cloud Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Lightning App Builder, open or create an Account, Contact, or Lead record page.
2. Place the Score Details for Unified Health Scoring component at an appropriate spot.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip We recommend creating a tab to place this component in.
3. Select the component.
4. In the Score Category field, select a score category.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can only select top-level categories.
5. Save your changes.

If you need to display multiple unified health profiles, add this component to the same page multiple times. Select the appropriate category for each instance of the component.