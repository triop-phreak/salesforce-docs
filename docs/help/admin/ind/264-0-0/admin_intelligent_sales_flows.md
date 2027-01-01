---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3d525c26aecb0d94b4a4db044b9af8266299db9d9c49c1171facaa3b380d49d
title: Register and Authorize Patient Product Orders Faster with Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d7bef4484e1ae250643e476f6a2a07c7120a489c6c8d5d03eb0e4324e56d37f
description: Salesforce provides two pre-built flows with Intelligent sales to make surgical visits easier. The Patient Registration and Order Authorization flows are both compatible with Intelligent Sales, and helps perform two assessment tasks that are common in surgical visits.
products:
  - Life Sciences
release: "264"
---
# Register and Authorize Patient Product Orders Faster with Flows

Salesforce provides two pre-built flows with Intelligent sales to make surgical visits easier. The Patient Registration and Order Authorization flows are both compatible with Intelligent Sales, and helps perform two assessment tasks that are common in surgical visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Patient Registration

This flow helps your reps assign products to the patients they’re used for in a visit. During visit execution, this flow creates an account record for the patient and records information about the products used, such as the serial number. If Person Accounts are enabled for your Salesforce org and the sales rep has access to person accounts, the record created is always a person account record. And if not, it’s a business account record.

## Order Authorization

This flow helps your reps generate an order record when a product is consumed during a visit. It also helps capture the visited party’s signature and consent to be billed for the order. This order record also has additional information such as the product consumed, its quantity, serial number, order amount, shipping address, and billing address. It also has a built-in barcode scanner that helps reps enter serial numbers faster.