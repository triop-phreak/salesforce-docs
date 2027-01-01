---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98cbbc5a9b166ae0fbf46060a8690040452ab03efb7f2215c48d577ba31109d6
title: Manage Payment Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_disputes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_disputes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 255cb9d67333f4f7e25c260c6cb54e2a878761d65f9dbdb034317c85042375d5
description: Review and resolve the disputes that constituents raise against their fees.
products:
  - Public Sector
release: "264"
---
# Manage Payment Disputes

Review and resolve the disputes that constituents raise against their fees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115657e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115657e60 ">To manage payment disputes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115657e60 ">Inbound Payment for Public Sector Access</td>

          </tr>
        </tbody>
      </table>

Constituents can dispute fees that have a status of Paid or Due. When a constituent raises a dispute in the portal, Salesforce creates a Dispute record against the fee.

Share these Dispute records with your standard users. Use any platform sharing mechanism.

- Queues
- Sharing sets
- Sharing rules
- Flows
- Apex

1. Open the **Regulatory Transaction Fee** record that the constituent disputed.
2. In the related list, review the Dispute records.
3. Review the dispute type and the attached files, and then resolve the dispute.