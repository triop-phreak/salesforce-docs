---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b4fe51de05a02402921c5961cf3c67126e61ba75d645240a24224c3441eb7c8
title: Deleting Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/partners_del.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.partners_del.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 958fcd23be974a1a7ff3e81960756df66de2f36a34c0a354bc92fa8da126feaf
description: Removing a partner from an opportunity or account removes the partner's relationship with the opportunity or account, but does not delete the account.
products:
  - Sales Cloud
release: "264"
---
# Deleting Partners

Removing a partner from an opportunity or account removes the partner's relationship with the opportunity or account, but does not delete the account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: all editions in orgs activated before Summer ’09</p>
              <p style="margin-bottom:0;">Available in:
                <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in orgs activated after Summer
                ’09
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39626e83">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e83 ">To delete partners from an account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e83 ">Edit on accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e83 ">To delete partners from an opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e83 ">
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on opportunities</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note If you change the account for an opportunity that has partners, all partners are deleted from the Partners related list.

To remove a partner relationship from an opportunity or account, click **Del** next to the partner’s name.

Removing a partner affects and opportunity or account in the following ways. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39626e137">Deleting a Partner From</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39626e139">Does This</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Deleting a Partner From" class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e137 ">An account</td>
              <td data-label="Does This" class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e139 ">Removes the partner from the account and from <em>all</em> opportunities for
                that account with which the partner was associated.</td>
            </tr>
            <tr class="">
              <td data-label="Deleting a Partner From" class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e137 ">An opportunity</td>
              <td data-label="Does This" class="slds-cell-wrap" style="vertical-align:top;" headers="d39626e139 ">
                <p>If the partner is associated with only one opportunity for an account, the
                  partner is removed from both the opportunity <em>and</em> the account.</p>
                <p style="margin-bottom:0;">If the
                  partner is associated with multiple opportunities for an account, the partner
                  is removed from that opportunity <em>only</em>. The partner remains associated
                  with other opportunities <em>and</em> with the account. </p>
              </td>
            </tr>
          </tbody>
        </table>