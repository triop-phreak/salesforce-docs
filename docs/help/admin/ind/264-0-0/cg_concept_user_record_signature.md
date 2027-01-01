---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c26f6c723c94af622f1dda8314d837abcd026a4b0c3bccd23e6146bd0960f03
title: Capture Signatures in an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_record_signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_record_signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 165089aef4495b9d997fd420da19c903cbaab2f9205ffdcd7ad327087d3d4c1e
description: Signatures are used when a customer or store manager confirms and releases an order. If an order template has an assigned signature template, when you release an order, the system initiates the process to capture the store manager’s signature.
products:
  - Consumer Goods
release: "264"
---
# Capture Signatures in an Order

Signatures are used when a customer or store manager confirms and releases an order. If an order template has an assigned signature template, when you release an order, the system initiates the process to capture the store manager’s signature.

### Required Editions

Ensure that the order isn’t in the Released status.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26974e48">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26974e48 ">To capture a signature in an order:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26974e48 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>
          </tr>
        </tbody>
      </table>

1. On the order header of an order, tap **Sign now**.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note If signature steps aren’t defined for signature templates, the system releases the order, without showing the signature page.
    
    Get the store manager’s signature, and tap **confirm**.
    
    You can add a single store manager’s signature to an order. You can multiple signature by configuring multiple signature steps, one for each signature to include other signatures

The system stores the captured signatures on a device, and syncs them with an order. You can also view the captured signatures on the mobile device from the Release Info tab of an order.

#### See Also

- [Signatures](https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_signatures.htm&release=264.0.0&type=5 "Admins can configure the signature flow for an object with relevant signatures from multiple roles using signature templates. For example, a signature flow that requires a signature from the store manager followed by the signature from the sales rep. Customize the signature flow for processes such as orders, contracts, and daily reports.")