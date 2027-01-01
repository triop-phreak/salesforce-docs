---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e84b1db264052ede439bcae044d89aed6be6de060ef35b5fa05c08e92fec318a
title: Manufacturing Cloud Mappings for Transaction Journal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_loyalty_transaction_journal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_loyalty_transaction_journal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6402d7304233558da87f8346fcc6685d6bb7f921a3e3515d28545a9168df725
description: These data mappings are for the Transaction Journal data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about sales reports and proofs of sale that distributors submit, and use this information to calculate rebates. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Transaction Journal

These data mappings are for the Transaction Journal data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about sales reports and proofs of sale that distributors submit, and use this information to calculate rebates. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Activity Date | Text | Activity Date |
| Created Date | DateTime | Created Date |
| External Record Id | Text | Reference Record Id |
| Industry | DateTime | Industry |
| Journal Date | Text | Journal Date |
| Last Modified Date | DateTime | Last Modified Date |
| Loyalty Transaction Journal | Text | Transaction Journal ID |
| Name | DateTime | Name |
| Transaction Amount | Number | Transaction Amount |
| Transaction Quantity | Number | Transaction Quantity |