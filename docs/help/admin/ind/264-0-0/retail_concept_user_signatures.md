---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 960ec6d4f7da57ea89ae83c604d9708b0e28185d60697c230d85bcbf3f228b9e
title: Signatures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_user_signatures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_signatures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2739f004964ecf317a14c0e94a4cf58204a8bdb32ce5031530bec35ce78acd9
description: Admins can configure the signature flow for an object with relevant signatures from multiple roles using signature templates. For example, a signature flow that requires a signature from the store manager followed by the signature from the sales rep. Customize the signature flow for processes such as orders, contracts, and daily reports.
products:
  - Consumer Goods
release: "264"
---
# Signatures

Admins can configure the signature flow for an object with relevant signatures from multiple roles using signature templates. For example, a signature flow that requires a signature from the store manager followed by the signature from the sales rep. Customize the signature flow for processes such as orders, contracts, and daily reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The Signature Handling page contains these sections:

- Header Attributes: Attributes that identify the user signature belonging to a process such as an order or a report. These attributes are shown while capturing or reviewing the signature. You can define the header attributes by using the Attribute Set in a signature template.![Header attributes in a signature](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_retail_signature_headerattributes.png)
- User Signature: The user's signature is shown along with the header attributes.

You can configure multiple signature steps, one for each signature. For each signature step, the system validates these items:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38033e78">If</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38033e81">Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38033e84">Then</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="If" class="slds-cell-wrap" style="vertical-align:top;" headers="d38033e78 ">Signature Required</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38033e81 ">Yes</td>

          <td data-label="Then" class="slds-cell-wrap" style="vertical-align:top;" headers="d38033e84 ">A signature for the corresponding signature step is mandatory.</td>

        </tr>
        <tr class="">
          <td data-label="If" class="slds-cell-wrap" style="vertical-align:top;" headers="d38033e78 ">Authentication</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38033e81 ">
            <ul>
              <li>None</li>

              <li>Name (optional)</li>

              <li>Name (required)</li>

            </ul>
          </td>

          <td data-label="Then" class="slds-cell-wrap" style="vertical-align:top;" headers="d38033e84 ">
            <ul>
              <li>None: The system doesn’t ask for the name of the contact.</li>

              <li>Name (optional): The user can enter the name of the contact, but there’s no
                forced validation.</li>

              <li>Name (required): The user must enter the contact's name.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Signatures in Print Layout](https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_signature_printlayout.htm&release=264.0.0&type=5)**  
    Use signature templates to configure the signature flow for an object and to include signatures of multiple roles in the Print Layout of the relevant process.