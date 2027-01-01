---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dfce416d80046f8d1311a2fffb950316c25ef513f8e938576350b63eafea181
title: Bulk Updates Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_bulk_update_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_bulk_update_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f35d32d169dd897057912583a25552bb192e735b00e7061558d2b97c1d461847
description: To protect your data integrity, Salesforce validates your bulk edits. If a line item update fails a validation rule, the system ignores the edit, shows an error message on the Media Planning Grid. The system also creates an ad operation job run outcome record with the error details.
products:
  - Media
release: "264"
---
# Bulk Updates Validation Rules

To protect your data integrity, Salesforce validates your bulk edits. If a line item update fails a validation rule, the system ignores the edit, shows an error message on the Media Planning Grid. The system also creates an ad operation job run outcome record with the error details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Salesforce runs validation against each line item. To process your bulk updates as expected, review these validation rules:

- The ad requested start and end dates that you want to update fall within the media plan's start and end dates.
- The field that you want to update is editable and visible. The system ignores updates to the read-only or hidden fields that you configured by using the ASM Draft Grid Rules and the ASM Draft Amend Grid Rules decision tables. For more information, see [How Decision Tables Work with Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_understand.htm&type=5&language=en_US).
- The products of the selected line items have a pricing model value assigned in Product Catalog Management (PCM), for example, CPC for Digital and Per Spot for TV.

This table provides examples of successful, partially successful, and failed bulk edits for line items:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d92046e73">Outcome</th>
        <th class="slds-cell-wrap" scope="col" id="d92046e76">Example</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Outcome" headers="d92046e73">Success</td>
        <td class="slds-cell-wrap" data-label="Example" headers="d92046e76">You edit the start date, end date, and the pricing model for a line item.
          Salesforce updates all fields are marks the status as successful because they meet these
          validation rules:<ul>
            <li>The new start and end dates fall within the media plan's date boundaries.</li>

            <li>The fields are editable and visible.</li>

            <li>Pricing model values updated are relevant to the products of the selected line
              items, for example, CPC for Digital and Per Spot for TV.</li>

          </ul>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Outcome" headers="d92046e73">Partial Success</td>
        <td class="slds-cell-wrap" data-label="Example" headers="d92046e76">You edit the start date, end date, and the pricing model for a line item.
          Salesforce updates only the pricing model value, and marks the status as partially
          successful because:<ul>
            <li>The new start and end dates falls outside the media plan's date boundaries or the
              date fields are read-only.</li>

            <li>Pricing model values updated are relevant to the products of the selected line
              items, for example, CPC for Digital and Per Spot for TV.</li>

          </ul>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Outcome" headers="d92046e73">Failure</td>
        <td class="slds-cell-wrap" data-label="Example" headers="d92046e76">You edit the start date, end date, and the pricing model for a line item.
          Salesforce doesn't update any field, and marks the status as failed because:<ul>
            <li>The new start and end dates falls outside the media plan's date boundaries or the
              date fields are read-only.</li>

            <li>Pricing model values updated aren’t relevant to the products of the selected line
              items.</li>

          </ul>
        </td>
      </tr>
    </tbody></table>