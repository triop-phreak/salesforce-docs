---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c4d6bec2f4cae47138a25e234f590baee2e48cfc5a7d95505b3ccd3e78fe2c3
title: Link Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_payment_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80857ab6dfdda192417e18829d420f8db65d81a7315c437524746582b6658f77
description: Link a claim to a valid parent claim with a matching planning anchor so calculations and resolution happen at the parent level.
products:
  - Consumer Goods
release: "264"
---
# Link Claims

Link a claim to a valid parent claim with a matching planning anchor so calculations and resolution happen at the parent level.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61053e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61053e66 ">To link claims:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61053e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

When claims are linked, the child claim records are locked, the claim's family status changes to Adopted, and the calculations are always done at the parent level.

And the child claim record appears in the parent claim's Child Claims related list.

1. From the App Launcher, find and select **Claims**.
2. Select an open claim that doesn’t have any linked tactics and the rejected amount is 0.
3. Enter the reference ID of the parent claim.
    
    The claim status of the parent claim must be Open. The planning anchor and claim template of the parent claim must be the same as those of the claim.
4. Save your changes.
    
    The family status of the record changes to Adopted.