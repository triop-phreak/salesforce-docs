---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ce08560faf1980a0bd7a739c8e21ad90f4987ab660793d88eafc9d5c37b8475
title: Manage the Substitution Valid for Today Setting (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_custom_setting_substitution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_custom_setting_substitution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08ff75b19396d3a6c8a6ba84896a44069424443a5b77024b94ef60f418b98fda
description: Starting Spring ’25, users can activate account substitution which is valid for the current date, even without having complete privileges to add account team members to the substituted account. However, the user activating the substitution still needs to be the customer manager for the related account. Up until Winter ’25, the activation of account substitution which is valid for current date, didn't work if the user didn't have complete privileges to add account team members to the substituted account.
products:
  - Consumer Goods
release: "264"
---
# Manage the Substitution Valid for Today Setting (Enhanced Model)

Starting Spring ’25, users can activate account substitution which is valid for the current date, even without having complete privileges to add account team members to the substituted account. However, the user activating the substitution still needs to be the customer manager for the related account. Up until Winter ’25, the activation of account substitution which is valid for current date, didn't work if the user didn't have complete privileges to add account team members to the substituted account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41371e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41371e63 ">To create a custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41371e63 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Find System Setting, and then click **Manage**.
3. To add a setting, click **New**.
4. Enter OvrideSharingForSubstTeamMbr as the name of the setting.
5. Save your changes.