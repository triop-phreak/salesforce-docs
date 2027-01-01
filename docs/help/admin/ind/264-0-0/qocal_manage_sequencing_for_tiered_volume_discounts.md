---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8178ef4448ba91c0f932b93a150a2ad45178169b2c6587b0bfd3120c22d76cb5
title: Configure Line Item Sequencing for Tiered Volume Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_manage_sequencing_for_tiered_volume_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_manage_sequencing_for_tiered_volume_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ccba493088b06f2f24f7659cc9b8563f0479cc7663cd0b83cb69f366c428f76
description: Define a sequencing field to control the order in which the system applies tiered or volume contractual discounts to sales transactions.
products:
  - Revenue Cloud
release: "264"
---
# Configure Line Item Sequencing for Tiered Volume Discounts

Define a sequencing field to control the order in which the system applies tiered or volume contractual discounts to sales transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242853e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242853e69 ">To configure the Cumulative Quantity Pricing Sort Order Tag Configuration setting: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242853e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

By default, the system sequences line items by quantity when applying tiered volume discounts, but you can override this behavior by setting a field in the Cumulative Quantity Pricing Sort Order Tag Configuration setting. To manage sequencing and apply discounts in sequence, your sales reps enter a sequence number in the configured field for each line item within the transaction.

Map the field that you want to use for sequencing to a custom context tag in your custom sales transaction context definition. See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US&type=5).

1. From Setup, in the Quick Find box, search for and select **Revenue Settings**.
2. For the Cumulative Quantity Pricing Sort Order Tag Configuration setting, enter the context tag of your field.
3. Save your changes.