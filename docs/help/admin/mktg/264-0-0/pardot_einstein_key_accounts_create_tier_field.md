---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 906ca68aaf35c17cdbc8e32f38ac6dcee8e97bc3a0556b738e68b43a59a49a10
title: Create an Account Tier Field in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_key_accounts_create_tier_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_key_accounts_create_tier_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3416ca1e739a81795360cd67664c5e92940453d84745547aede3abaf60a0bc20
description: Users can filter automation rules by Einstein Key Accounts Identification account tier. To show the account tier field when users are creating rules, an admin must first map the field in Account Engagement as a custom field.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create an Account Tier Field in Account Engagement

Users can filter automation rules by Einstein Key Accounts Identification account tier. To show the account tier field when users are creating rules, an admin must first map the field in Account Engagement as a custom field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23191e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23191e77 ">To create a custom field in <span>Account Engagement</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23191e77 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23191e77 ">To select a custom field in automation rules and segmentation lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23191e77 ">
              <p><span>Account Engagement Administrator or Marketing
                  role</span></p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CRM User, Sales User, or Services User with Marketing User selected in User
                Details</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Object and Field Configuration**, and then select **Account Fields**.
3. Click **\+ Add Custom Field**.
4. Enter Account Tier in the Name field.
5. In the Salesforce.com Field Name field, select **Tier (Tier)**.
6. Select any other settings that you prefer, and click **Create Custom Field**.