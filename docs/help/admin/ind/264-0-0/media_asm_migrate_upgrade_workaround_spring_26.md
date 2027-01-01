---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f15c110db9c5072a90b409eabd62e3ec9c1309f983c95558104c392878bf25e
title: Update Integration Procedure Configuration to Enable Line Item Deletions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_upgrade_workaround_spring_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_workaround_spring_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef154a0610bd0ef89d9e5c40bcb4f94d16f171faad624de7d34b5c1f724c8085
description: If your Omni interaction configuration apexclass equals True in your org, you can't delete line items in media plans. Update the vplAds-DeleteLineItem integration procedure configuration to resolve this issue.
products:
  - Media
release: "264"
---
# Update Integration Procedure Configuration to Enable Line Item Deletions

If your Omni interaction configuration apexclass equals True in your org, you can't delete line items in media plans. Update the vplAds-DeleteLineItem integration procedure configuration to resolve this issue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108375e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108375e65 ">To update the integration procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108375e65 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omnistudio Integration Procedure**.
2. In the list of integration procedures, find the vplAds-DeleteLineItem integration procedure, and open its active version.
3. Under STRUCTURE, select DeleteCartItemsAPI, and in the Properties section, click **Deactivate Version**.
4. In the Remote Class field, update .vlocity\_cmt.CpqAppHandler to vlocity\_cmt.CpqAppHandler.
5. Save your changes, and activate the version.