---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45f72fbc1211590eaf04fd736a92c2cc42c381faa582c3de530b4e0e9c0bac96
title: Using Contract Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_using_contract_lifecycle_management_376999.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_contract_lifecycle_management_376999.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6064e3b51a41b64d6159a2282718e9b7c157e6ac97411c5dbea383bf1b1bb81
description: Typically, a business administrator creates contract document templates and clauses. Other users can create and edit actual contract documents. Typically, you create contracts from Opportunities, Orders, or Quotes as a part of the CPQ flow.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using Contract Lifecycle Management

Typically, a business administrator creates contract document templates and clauses. Other users can create and edit actual contract documents. Typically, you create contracts from Opportunities, Orders, or Quotes as a part of the CPQ flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Guest users cannot create contracts.

Contract Documents Manager is a Visualforce page that provides access to the contract document versions and their attached files. Versions are listed in descending order, from newest to oldest. You can perform contract document operations on contract document versions. Contract document operations are Vlocity Actions, which are driven by the Contract State Model.

The Contract Document Manager includes the following:

- Figure 1: Active document version
- Figure 2: Document operations
- Figure 3: Attached files
- Figure 4: older document versions

**Contract Documents Visualforce Page**

![Document workflow screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/use_contract_life_cycle_management.jpg)

Contract Document Manager provides security and abstraction. The contract document itself comes from the Notes and Attachments section of the contract document version. You can control who can perform an operation and under what conditions.

- **[Previewing a Contract](https://help.salesforce.com/s/articleView?id=ind.v_contracts_previewing_a_contract_377021.htm&release=264.0.0&type=5)**  
    You can preview a contract in HTML format. You can also generate a PDF or Microsoft Word document from the HTML document and attach that document to the Contract object. You can do this for both active and inactive versions of the contract document.
- **[Submitting a Contract for Approval](https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_approval_377059.htm&release=264.0.0&type=5)**  
    Use the Contract State Model for approval and its transitions. Approvals can happen using email, the Vlocity web app, or the Vlocity mobile app.
- **[Submitting a Contract for eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_esignature_377070.htm&release=264.0.0&type=5)**  
    DocuSign manages the contract document signature flow. After DocuSign gathers the signatures, DocuSign sends the signed contract document back. Vlocity CLM can automatically attach the signed contract document to the latest version of the contract. Vlocity CLM and DocuSign are integrated to use eSignatures.
- **[Renewing a Contract](https://help.salesforce.com/s/articleView?id=ind.v_contracts_renewing_a_contract_377142.htm&release=264.0.0&type=5)**  
    Vlocity CLM can generate renewal notifications before contract expiration.
- **[Setting a Contract For Auto Renewal](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_a_contract_for_auto_renewal_377209.htm&release=264.0.0&type=5)**  
    You can save time by setting a contract for auto renewal using a scheduled apex job. The RenewContractBatchJobScheduler job can be initiated towards the end of a contract's current term to automatically extend the term. An email notification is sent to the customer based on the renewal notification setting.
- **[Terminating a Contract](https://help.salesforce.com/s/articleView?id=ind.v_contracts_terminating_a_contract_377308.htm&release=264.0.0&type=5)**  
    You can terminate a contract for reasons that the contract administrator specifies.
- **[Why Do I Receive Apex Errors When Changing a Contract Status?](https://help.salesforce.com/s/articleView?id=ind.v_contracts_why_do_i_receive_apex_errors_when_changing_a_contract_status_.htm&release=264.0.0&type=5)**  
    The Vlocity State Model (also referred to as the Vlocity Contract Model) is a feature that allows organizations to implement contract status transitional validation to ensure that contracts comply with complex processes and industry regulations.