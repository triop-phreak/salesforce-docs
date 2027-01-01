---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13ba639e7607f3711780578b00b5e6fc2c60ab91235b38c9825211fbba316c6d
title: Share Records with Constituent Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_share_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_share_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3002112bee574c01500bc3ff5accd3d8dfd0fb1ac9d90c54dbef3e91666eaf3f
description: Share Regulatory Transaction Fee and Invoice records with constituent users so that they can see and pay their fees.
products:
  - Public Sector
release: "264"
---
# Share Records with Constituent Users

Share Regulatory Transaction Fee and Invoice records with constituent users so that they can see and pay their fees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72823e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72823e60 ">To share records with constituent users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72823e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Salesforce applies payments to invoices. For that reason, share records from both the Regulatory Transaction Fee and Invoice objects with constituent users.

Use any platform sharing mechanism.

- Sharing sets
- Sharing rules
- Queues
- Apex
- Flows

This example uses sharing sets.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Sharing Sets**.
2. Create a sharing set that grants constituent users access to the Regulatory Transaction Fee and Invoice records that are associated with their account or contact.