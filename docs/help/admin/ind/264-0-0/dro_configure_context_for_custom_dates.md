---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99c9a629c8ae3fec7989ebc2304735538d3535d7740e7ff63a0be82533f9fb70
title: Configure Context Definition Fields for Future Dated Fulfillment Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_context_for_custom_dates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_context_for_custom_dates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee5b1df00227b5756af7137d633a0b8afdaf7c20b34935219b4a131182057dc
description: You can configure the execution of steps in your orchestration plan based on custom dates that correspond to date or datetime tags in context definition.
products:
  - Revenue Cloud
release: "264"
---
# Configure Context Definition Fields for Future Dated Fulfillment Steps

You can configure the execution of steps in your orchestration plan based on custom dates that correspond to date or datetime tags in context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132844e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132844e69 ">To define how a product decomposes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132844e69 ">
              <p>Fulfillment Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

Follow these steps when you configure the context definition:

- Extend the Sales Transaction context definition with new Date/Datetime fields. Optionally, you can add the Date/Datetime fields in SalesTransactionItem and FulfillmentTransactionItem context nodes. Generate tags for the new fields.
- If you intend to use a combination of order line items and fulfillment line items as step sources for the future dated step, create context fields with the same name in both SalesTransactionItem and FulfillmentTransactionItem context nodes. Create unique context tags for these fields.
- Map the context tags to Date/Datetime fields on the Order Product and Fulfillment Order Product standard objects.