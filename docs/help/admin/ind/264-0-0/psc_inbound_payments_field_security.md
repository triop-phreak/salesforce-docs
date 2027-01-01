---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3f36eed5c83d1d428001705bf82572fe3668ae91c483850e578ca100d269452
title: Configure Regulatory Transaction Fees for Invoicing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf311c03bf14c939dc71bfcf2b2e8bcdb02c1979d7c3c8f8154ee072b1e7a3b9
description: Secure the financial fields on the Regulatory Transaction Fee object for external users, and add the payment fields to your page layouts.
products:
  - Public Sector
release: "264"
---
# Configure Regulatory Transaction Fees for Invoicing

Secure the financial fields on the Regulatory Transaction Fee object for external users, and add the payment fields to your page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41966e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41966e60 ">To set field-level security and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41966e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Make key Regulatory Transaction Fee financial fields read-only for external users to prevent unauthorized modifications.

1. From Setup, in Object Manager, select **Regulatory Transaction Fee**.
2. Select **Fields & Relationships**.
3. For each financial field that you want to restrict, set field access to **Read-Only** for constituent user profiles.
    
    Restrict the Invoicing Status, Description, Status, Due Amount, and Paid Amount fields.
4. On the Dispute object, set the Regulatory Transaction Fee lookup field to **Read/Write** for constituent user profiles.
    
    Constituents need write access to this field so that they can raise disputes.
5. Save your changes.
6. Update the Regulatory Transaction Fee page layout to include the Invoicing Status, Description, Status, Due Amount, and Paid Amount fields.
7. Update the Regulatory Transaction Fee Item page layout to include the fields that your agency needs for payments.