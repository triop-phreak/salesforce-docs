---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639c50f55584a1c6e447d98922a447f7604bed0416c57939a72f7741de484ca3
title: Calculation of TPM Account Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_account_plan_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642b445df733c3ddceaca539803f972506d037c9a23b4fe5ef2954c0a9bd56c6
description: The values in an account plan view are updated when the nightly batch processes run.
products:
  - Consumer Goods
release: "264"
---
# Calculation of TPM Account Plans

The values in an account plan view are updated when the nightly batch processes run.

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
    </table>

The system calculates the account plan by sequentially performing these actions:

- Determines the sales organizations and accounts that the nightly batch is to be initiated for by checking the Batch Process Configuration custom setting.
- Determines the promotions for every customer and sales organization.
- Creates the necessary object queues for promotions, account product list, and account plans in CG Cloud Processing Services.
- If no process queue is available, the system creates one for each sales organization cluster.
- Fills promotion object queues and calculates the promotions.
- After calculating the promotions, the system starts to update the account product list. To complete this process, the dynamic queue process fills the account product list object queues.
- Fills in the account plan queue, and then calculates the account plan.