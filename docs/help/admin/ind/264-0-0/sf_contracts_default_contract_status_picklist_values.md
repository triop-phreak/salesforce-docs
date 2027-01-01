---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 624b3c673885a410b6ad4d957534c5daacfb9e7459a20d78ab9f72c988e2e033
title: Contract Status Picklist Values in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_default_contract_status_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_status_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0103757c3b360cf9fa3942d9fd20f0f6995a8736342298759867fa848cb2394c
description: The Contract Status picklist field drives the state model. The ContractManagement license adds default values to this field that map to the Object State Definition.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Status Picklist Values in Salesforce Contracts

The Contract Status picklist field drives the state model. The ContractManagement license adds default values to this field that map to the Object State Definition.

## Default Values

Standard Salesforce orgs include three contract status values: Draft, In Approval Process, and Activated. When you enable the ContractManagement license, the system adds these additional values: Rejected, Negotiating, Awaiting Signature, Signature Declined, Signed, Canceled, Contract Expired, and Contract Terminated.

![Default contract status picklist values: Draft, In Approval Process, Rejected, Negotiating, Awaiting Signature, Signature Declined, Signed, Activated, Contract Expired, Contract Terminated, and Canceled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractstatuspicklistvalues.png)

## Managing the Picklist

- Add custom picklist values and reorder existing values as needed.
- Status values added by the ContractManagement license can't be deleted, even if you later disable the license.
- Status category values can't be customized.
- Don't rename default picklist values. Each value maps one-to-one to an Object State Value, and renaming breaks that mapping.

## Reorder Contract Status

You can use the Reorder button to modify the sequence of the contract states.

1. From **Setup**, click **Object Manager**.
2. Type Contract in the **Quick Find** box.
3. Click **Contract** and then click **Fields & Relationships**.
4. Click **Status** and scroll to the Contract Status Picklist Values section.
5. To reorder the picklist values:
    1. Click **Reorder**.
    2. Use the arrow keys to reorder the picklist values.
        
        Salesforce recommends the following order for contract states: Draft, In Approval Process, Rejected, Negotiating, Awaiting Signature, Signed, Signature Declined, Activated, Contract Expired, Contract Terminated, and Canceled.
        
        This change will reflect on the contract page.
    3. Save your changes.