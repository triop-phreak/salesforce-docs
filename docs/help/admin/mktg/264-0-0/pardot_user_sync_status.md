---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21d1c751a79fd20cd3be3e72aa2ac5e9b43ccbb757b2e37d0dc6a31b633340e7
title: Find the Right User Sync Documentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_user_sync_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_user_sync_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a69d695d3dd9e8ba92b7aef9b607e6fab60754c91560d589023e55f970f1204f
description: Salesforce User Sync was updated on July 20, 2020 with the Summer ’20 release. The process for User Sync setup varies depending on when your business unit was created and if you currently use the legacy version. You can check the current User Sync status in your Business Unit Settings.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Find the Right User Sync Documentation

Salesforce User Sync was updated on July 20, 2020 with the Summer ’20 release. The process for User Sync setup varies depending on when your business unit was created and if you currently use the legacy version. You can check the current User Sync status in your Business Unit Settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102348e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102348e56 ">To view business unit settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102348e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you’re setting up a new business unit, use the [Account Engagement Setup Implementation Guide](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/pardot_implementation_guide.pdf).

Confirm your current User Sync status, then follow the setup instructions that apply to your business unit.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Scroll to Salesforce User Sync.
3. Note which of these scenarios your business unit is in and follow the instructions. .
    
    |  |  |
    | --- | --- |
    | Enabled | In [User Sync Basics](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_considerations.htm&release=264.0.0&type=5 "User Sync moves Account Engagement user access settings to Marketing Setup in Salesforce. Synced user records in Account Engagement are read-only and inherit information from Salesforce."), review the sections on User Management and Salesforce Profiles and Account Engagement. |
    | Enabled, but not opted into Salesforce config | Use the [Salesforce User Sync Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_user_sync_implementation_guide.pdf). Alternatively, you can follow the instructions found here in Salesforce Help. This scenario either means you currently have the legacy version of User Sync, or that your business unit was created after the Summer ‘20 release. |
    | Disabled | Follow the instructions in [Enable Salesforce User Sync](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_user_sync_legacy.pdf). This scenario means your business unit was created before the Summer ‘20 release and you don’t have User Sync enabled. |