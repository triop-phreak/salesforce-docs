---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a034cb42fe972aab627025ecc41ea70fa7b9b64cd3a149f0dfbe7e42c7a74b4
title: Use Cases for Data True-Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_usecases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_usecases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bc2e64e85a1232106b22858522d45b37d85ddae11f6bcc905a4cf9551dcae03
description: Explore common contract lifecycle scenarios where Data True-Up (DT) helps you maintain consistency between the document values and Salesforce record fields. Preserve redlines, minimize manual effort, and make sure that data stays aligned across teams and systems.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Use Cases for Data True-Up

Explore common contract lifecycle scenarios where Data True-Up (DT) helps you maintain consistency between the document values and Salesforce record fields. Preserve redlines, minimize manual effort, and make sure that data stays aligned across teams and systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5735e70">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5735e73">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e70 ">Redline Preservation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e73 ">
              <p>During negotiation, legal teams often redline contract documents directly in Microsoft
                Word. While making tracked edits, they update field values such as pricing terms, contract
                duration, or service start dates. For example, a lawyer updates the start date from August 1
                to August 15 directly in the document. </p>
              <p style="margin-bottom:0;">With Data True-Up, review each affected token,
                compare it with the corresponding Salesforce field, and decide whether to update the
                document or the record. This process preserves redlines, so you keep the previous value for
                reference while ensuring the record stays accurate.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e70 ">Syncing finance data during internal review</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e73 ">
              <p>When a contract record in Salesforce is linked to an external system, finance-related
                fields such as payment schedules or revenue recognition dates can change automatically.
                During an internal review, the legal team updates other terms directly in the document.
              </p>
              <p style="margin-bottom:0;">With Data True-Up, pull the latest finance data from Salesforce into the document before
                finalizing it. Ensuring that the document reflects the most current financial information
                without losing the legal team’s edits.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e70 ">Adjust pricing after proposal revisions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e73 ">
              <p>When a sales team revises a contract proposal based on customer feedback, the
                account executive updates pricing. For example, the account executive increases the
                consulting rate from $150 to $175 per hour. The account executive also adjusts hours from
                200 to 220 directly in the line-item table after the document generation.</p>
              <p style="margin-bottom:0;">With Data
                True-Up configured to use DT_ prefixed line-item repeating tokens, run True-Up to compare
                the document’s line-item values with the Salesforce record. Confirm whether to overwrite
                the Salesforce line-item fields with the updated document values or update the document
                from Salesforce. Running Data True-Up in this scenario helps make sure that pricing
                adjustments and quantity changes remain consistent between the contract document and
                Salesforce records. Thus, reducing the manual reconciliation work and improves accuracy for
                billing and forecast reporting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e70 ">Keep related record information current in contracts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5735e73 ">
              <p style="margin-bottom:0;">Contract documents often include fields that originate from objects related to the
                contract, such as quote or opportunity, which changes independently of contract fields. For
                example, in manufacturing after negotiation with a customer, a sales coordinator updates
                the quote to reflect a revised delivery schedule. The coordinator also updates pricing for
                parts after the contract document generation.</p>
              <p style="margin-bottom:0;">With Data True-Up tokens that use the DT_
                prefix and nested references to related objects, you can run Data True-Up to fetch updated
                related object field values from Salesforce and sync them into the contract document.
                Ensuring that the quote details such as delivery dates and pricing remain current in the
                contract document after negotiation. Keeping these related field values in sync reduces
                discrepancies between document content and Salesforce data and supports consistent planning
                and execution.</p>
            </td>

          </tr>
        </tbody>
      </table>