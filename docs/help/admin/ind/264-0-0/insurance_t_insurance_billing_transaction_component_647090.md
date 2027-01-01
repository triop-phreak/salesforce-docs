---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 529554b6d39953034b810ffb021048176b88b995eb08b57fc39b43e0efb9b12b
title: Insurance Billing Transaction Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_billing_transaction_component_647090.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_transaction_component_647090.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae6a196e487c3a2b3bb9da48cfe3df9869e9fae6e89d08a3e49e74363bc05796
description: Your Policyholder site users can view a summary of previous transactions on their account on the Insurance Billing Transactions component.
products:
  - Insurance
release: "264"
---
# Insurance Billing Transaction Component

Your Policyholder site users can view a summary of previous transactions on their account on the Insurance Billing Transactions component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyBillingTransactions\_nds
- LWC: cfInsPolicyBillingTransactions\_nds
- Label: **Insurance Policy Billing Transactions Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Billing Transactions component looks like when it's rendered in the Policyholder portal:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/past_transactions.png)

The parts of this component are:

1. Text label:
    
    **Past Transactions**
2. Child Custom Lightning web component (LWC): **insPolicyTransactions**
    
    The Custom LWC displays information about transactions, including:
    
    - The transaction post date
    - The transaction description
    - The transaction type
    - The amount of the transaction

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_transactions_flexcard_2.png)

1. Custom LWC: **insPolicyTransactions**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The `listSize` is set to 5 by default, however, you can change this on the Properties tab of the custom LWC.

## Data Source Called by this Component

The Insurance Billing Transactions component uses the **InsGetPolicyTransactionDetails** Omnistudio Data Mapper to fetch the transaction details and pass them into the custom LWC.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview