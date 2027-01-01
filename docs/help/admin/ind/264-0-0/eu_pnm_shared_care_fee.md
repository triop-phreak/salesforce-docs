---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9df0d2afe26911096d640b45d0334270320fdec78c9991a069a3ebbe6d8ba64
title: Shared Saving Payment Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_shared_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_shared_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c3959a414c7c0ff5d0ed7a9e4b8e410b2feba7cccb086c0a3ed0904e42305d
description: Use these fields to define payment terms for a contract of agreement type Shared Savings Payment Agreement. This agreement type supports the Shared Savings payment type in which the payer shares the profit and loss with the provider and provider groups.
products:
  - Health
release: "264"
---
# Shared Saving Payment Agreement Fields

Use these fields to define payment terms for a contract of agreement type Shared Savings Payment Agreement. This agreement type supports the Shared Savings payment type in which the payer shares the profit and loss with the provider and provider groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

| Field | Description |
| --- | --- |
| Contract Payment Agreement | The related contract payment agreement record. |
| Benchmarked Expenditure Amount | The expenditure amount for the selected benchmark period. |
| Forecasted Expenditure Amount | The expenditure amount that's forecasted for the contract payment agreement duration. |
| Qualifying Profit Percentage | The minimum profit percentage required to share the profit. |
| Profit Plan Description | The description of the shared savings payment agreement when a profit is attained. |
| Loss Plan Description | The description of the shared savings payment agreement when there's a loss. |
| Benchmark Start Date | The start date of the benchmark period based on which the profit or loss is determined for the Shared Saving payment type. |
| Benchmark End Date | The end date of the benchmark period based on which the profit or loss is determined for the Shared Saving payment type. |