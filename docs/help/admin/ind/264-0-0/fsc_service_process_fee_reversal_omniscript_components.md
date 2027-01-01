---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75ab22a61f361b6a175a250cb8d183712e73b4890e419ca16b1f2f0760807e24
title: Required OmniScript Components for Fee Reversal Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ac920286e32b299fd9ef42ea146a12ebcaa7dfef1f5a1434c0729c6274fe9a
description: Check that the required components are in place in Salesforce to support the Fee Reversal service process.
products:
  - Financial Services
release: "264"
---
# Required OmniScript Components for Fee Reversal Service Process

Check that the required components are in place in Salesforce to support the Fee Reversal service process.

The FeeReversal OmniScript calls the following Integration Procedures, Omnistudio Data Mappers, FlexCards, LWCs (Lightning Web Components), and Apex methods.

Integration Procedures:

- FSC\_GetFeeReversalTransactions
- FSC\_ValidateFeeReversalTransactions
- FSC\_FeeReversalCreateCase
- FSC\_GetFeeReversalFinancialAccounts

Omnistudio Data Mappers:

- FSCFeeReversalGetFinancialAccounts (Extract)
- FSCFeeReversalTransactionAge (Transform)
- FSCFeeReversalFilterFinancialAccounts (Transform)
- FSCFeeReversalTransformFinancialAccounts (Transform)
- FSCFeeReversalFilterTransactions (Transform)

FlexCards and Lightning Web Components:

- FSCFeeReversalTransactions (FlexCard)
- FSCFeeReversalFinancialAccounts (FlexCard)
- FSCFeeReversalSummary (FlexCard)
- FSCFeeReversalTransactionDataTable (FlexCard)

Apex Classes:

The FeeReversalHelperFunctions Apex class handles some of the complex business logic behind the OmniScript.