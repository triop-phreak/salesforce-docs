---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aec335eb12ff3f4e46c9f5fe64c3728fc6b5954c4bc8df9999ecb9941607bdd0
title: Generate an Invoice for a Regulatory Transaction Fee
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_generate_invoices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_generate_invoices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e728af1e1cc2d90f52abc6c864017c7a75c5d62f186815c5d449ff14224b2fb7
description: Generate and post an invoice from a Regulatory Transaction Fee so that a constituent can pay the fee.
products:
  - Public Sector
release: "264"
---
# Generate an Invoice for a Regulatory Transaction Fee

Generate and post an invoice from a Regulatory Transaction Fee so that a constituent can pay the fee.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50951e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50951e60 ">To generate an invoice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50951e60 ">Inbound Payment for Public Sector Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Setting Invoicing Status to Invoiced and Posted also sets the fee's Status to Due. You don't need to update both fields.

1. Open a **Regulatory Transaction Fee** record.
2. For **Invoicing Status**, select **Invoiced and Posted**.
    
    This change triggers a synchronous call to the billing engine, which generates an Invoice record. You can automate this step by updating Invoicing Status from the workflow that creates the fee.

After you generate and post the invoice, Salesforce locks most fields on the Regulatory Transaction Fee record, such as Amount, to maintain data integrity. To make further changes, cancel the existing fee by using the Orchestration API. If invoice generation fails, for example because the billing API is unavailable, the transaction rolls back and an error message appears.