---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f5996a10679236882f1ad1d9af45ada0f3119770ce588a4690d8c1634a3440c
title: Approval Processes for DSD and Van Sales (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_dsd_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_dsd_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e86a5835f4ae32568ea8e60ead08abcea3b5ea87c1e12ee60382975f69f93192
description: Similar to Retail Execution orders, all Direct Store Delivery and Van Sales orders are set to Ready status after drivers complete their order on the offline mobile app and the order's approval processes are completed. Here are considerations made while setting up direct approval processes of the Advance Orders object shipped as part of Static Resources for Direct Store Delivery and Van Sales.
products:
  - Consumer Goods
release: "264"
---
# Approval Processes for DSD and Van Sales (Enhanced Model)

Similar to Retail Execution orders, all Direct Store Delivery and Van Sales orders are set to Ready status after drivers complete their order on the offline mobile app and the order's approval processes are completed. Here are considerations made while setting up direct approval processes of the Advance Orders object shipped as part of Static Resources for Direct Store Delivery and Van Sales.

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
      </table>

- Only the direct approval processes are used for delivery documents and van sales orders.
- Retail Execution orders are updated with status as Ready once an approval process is granted. Up until Spring ’25, you couldn’t set the status of DSD orders as Ready. Starting Summer ’25, DSD orders are set to Ready status post the approval process.
- If you're an upgrade customer, we recommend reviewing the Initial Submitter field and updating it to Group: All Internal Users.