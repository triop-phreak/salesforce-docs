---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9078db33ae2ecfa00667e61607267b47841f42c8af62f08335741861f229a13
title: Close a Gift Commitment in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_close_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_close_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b7a439c10cc177422ef82485dbcf059c1e6c1aea6adee4eaaa2642ce85fb69b
description: Close a gift commitment when you no longer need to track it.
products:
  - Nonprofit
release: "264"
---
# Close a Gift Commitment in Nonprofit

Close a gift commitment when you no longer need to track it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38576e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d38576e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d38576e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38576e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38576e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38576e85 ">To close a gift commitment:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d38576e88 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Select the gift commitment that you want to close.
3. Click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/actions_menu.png), and then select **Close Gift Commitment**.

After you close a gift commitment, the status of the unpaid or failed gift transactions is updated depending on the value of the Formal Commitment Type field.

 
| Value of Formal Commitment Type Field | Status of Unpaid or Failed Transactions |
| --- | --- |
| Verbal | Canceled |
| Written | Written Off |

To include the Formal Commitment Type field, customize the commitment page layout.