---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7f1b774effa51d72ee4102f70f3e6c6e7a6c7ff75f3e6ea1f840da1429c01f6
title: Transfer User Management to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_setup_user_sync_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_setup_user_sync_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7f845d5b0fcad5eaa75874c22f55bfdeecce6db93d18b19429395dce3b053e5
description: After your Salesforce admin has assigned users to Account Engagement, your Account Engagement admin can map Salesforce profiles to user roles in Account Engagement. Then, the Account Engagement admin transfers user management to Salesforce to create an Account Engagement profile for users assigned from Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Transfer User Management to Salesforce

After your Salesforce admin has assigned users to Account Engagement, your Account Engagement admin can map Salesforce profiles to user roles in Account Engagement. Then, the Account Engagement admin transfers user management to Salesforce to create an Account Engagement profile for users assigned from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement</span> business units created after July 20, 2020 or with Salesforce User Sync enabled before that date</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98145e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98145e72 ">To transfer user management to Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98145e72 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Salesforce Connector page.
    - In Account Engagement, select **Admin** and then select **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce Connector, and select **Edit**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector, and select **Edit Settings**.
2. Click the **User Sync** tab.
3. Review the default user roles for each Salesforce profile. If needed, use the dropdowns to change the assigned roles. You can come back and edit the profile-to-role mapping table later.
4. Save your changes, and then click **Opt In** to transfer user management to Salesforce.

After user management is transferred, a profile is created for each user assigned in Salesforce. User changes in Salesforce typically take about 10 minutes to take effect.