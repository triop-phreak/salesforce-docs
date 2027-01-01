---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff95336e7030bfc6e167dd8f209b9599ee30de4efc0467810b8dc1868c48b3a3
title: Long-Term Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_account_plan_long_term_agreement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_long_term_agreement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b56bee95ec818c5ec4868f13ced9fdaea8b42e3b932c82c661e07bff235c4971
description: A Long Term Agreement (LTA) is a contract between a manufacturer and a retailer over an extended period.
products:
  - Consumer Goods
release: "264"
---
# Long-Term Agreements

A Long Term Agreement (LTA) is a contract between a manufacturer and a retailer over an extended period.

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

Typically, LTAs are used to monitor non-promotion spends of an account (Account P&L). In Spend Planning Card (SPC), you can maintain LTA rates either per product and week or by entering a total value and then using the distribution logic. To include or exclude LTAs, use the `Promotion Type` filter in the Account Plan.

You can use promotion templates to define long-term condition types. Use a calculation schema (LTA KPI Set) to help users define the volume for:

- The predicted outcome of the LTA.
- Spends on the Spend Rate Card.

The system calculates LTA costs based on the entire retailer volume, for both promoted and non-promoted products. A manufacturer is contracted to supply products based on the agreement; however, the work of a retailer can vary. For example, including shelf space, positioning guarantees, reduction of invoice deductions, agreement to run a specified number of promotions per year, and so on.