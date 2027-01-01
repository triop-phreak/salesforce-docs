---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51944f34f8efcdafb931d86324e14fd5854d555e70ec77730e64f7308d148c51
title: Combine Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_payment_combine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_combine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d1cafd86210e98b9de9c26040da79752fee370a519bca1ca54d49488483380c
description: To help resolvers, such as account managers, resolve claims at one go, combine claims.
products:
  - Consumer Goods
release: "264"
---
# Combine Claims

To help resolvers, such as account managers, resolve claims at one go, combine claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33319e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33319e66 ">To combine claims:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33319e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select the claims that you want to combine, and then click **Combine**.
    
    Make sure that all selected claim records have the same planning anchor and claim template. The claim status must be Open and the family status must be Orphan. Also, the claims must not have any tactics and the rejected amount must be 0.
3. Click **Combine**.
    
    The system redirects you to the claim details page of the new parent claim, which shows the linked claims in the Child Claims related list.