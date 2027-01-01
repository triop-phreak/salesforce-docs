---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2764fe92598ea358b668e52a1269d032f69695969f58176934ff29515cd30171
title: Overspending Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_overspend_rbf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_overspend_rbf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3b13be16820c6df4470fbda3902122a8308a188a5d58313e70047d6e2831809
description: If a customer fund doesn’t have enough money for an event, the key account manager (KAM) can overspend the fund. However, overspending is possible for an account only if an overspend percentage is defined in the Customer Extension of the account.
products:
  - Consumer Goods
release: "264"
---
# Overspending Funds

If a customer fund doesn’t have enough money for an event, the key account manager (KAM) can overspend the fund. However, overspending is possible for an account only if an overspend percentage is defined in the Customer Extension of the account.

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

For fixed funds, the Overdraw Allowance Percentage calculates an overdraw allowance of the money that can be moved into the fund or out of the fund. For rate-based funds, the Overdraw Allowance Percentage calculates an overdraw allowance that can be earned on top of the defined fund.

A unique Overdraw Allowance Percentage value must be maintained for every customer, and this value applies to all fund types.