---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbd914a350409f18786bd7c02bd00845de37eab1478614287b4edc86387d0d6d
title: Setting Up DocuSign Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_setting_up_docusign_integration_370804.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_docusign_integration_370804.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86c8d2352a540cd20b7452c007aa78aa34a3913cdb5fca873e9366e492cda268
description: "Vlocity CLM uses DocuSign to support eSignatures. Using DocuSign, you can:"
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Setting Up DocuSign Integration

Vlocity CLM uses DocuSign to support eSignatures. Using DocuSign, you can:

- Define DocuSign tags on a contract template and contract documents.
- Send a contract document for review and signatures.
- Track the signed contract document and update the contract record status.
- Accept the signed contract document online or by fax.
- Automatically invalidate a contract document that is pending signatures if a new contract document supersedes it.

When an envelope is created in DocuSign, if there is no customer action, the envelope may expire or become voided. If this happens, the ContractSignatureVoidedStatus and ContractSignatureExpiredStatus settings on the Contract Type determine what happens to the contract.

- **[Setting Up the Remote Site](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_the_remote_site_370819.htm&release=264.0.0&type=5)**  
    To configure DocuSign to work with Contract Lifecycle Management, you must connect Salesforce to a DocuSign account. You set up the DocuSign remote site as one of the websites your Salesforce org can invoke.
- **[Setting Up the DocuSign System User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_the_docusign_system_user_370852.htm&release=264.0.0&type=5)**  
    Each customer must have its own DocuSign account. The account may include multiple DocuSign users. Among the users, one is the Vlocity CLM API user. The DocuSign integration uses the DocuSign Send On Behalf Of (SOBO) feature. A single user in an account can authenticate for other account members.
- **[Modifying the DocuSign Admin Account](https://help.salesforce.com/s/articleView?id=ind.v_contracts_modifying_the_docusign_admin_account_370875.htm&release=264.0.0&type=5)**  
    To use a different DocuSign account, you can modify the DocuSign configuration.
- **[Setting Up the DocuSign User Account](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_the_docusign_user_account_370891.htm&release=264.0.0&type=5)**  
    To integrate with DocuSign, a user must be a valid DocuSign user within the same DocuSign account as the Vlocity CLM user.
- **[Scheduling a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.v_contracts_scheduling_a_docusign_job_to_poll_for_document_signed_status.htm&release=264.0.0&type=5)**  
    Vlocity Contract Lifecycle Management provides an Apex class called `ContractEnvelopeStatusScheduler` that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the eSignature process. If you schedule this class from the Salesforce UI, it can only be scheduled every hour (this is intended Salesforce behavior). However, you can schedule the class from the Developer Console at more frequent intervals. Since DocuSign places its own 15-minute minimum interval requirement in between two successive calls, the following example shows how to schedule using schedulers that run 15 minutes apart, so that four jobs are run every hour. You can run this with less number of schedulers if you want to poll DocuSign less frequently.
- **[Set Up Generic Documents For DocuSign eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_370946.htm&release=264.0.0&type=5)**  
    You can send documents generated from objects other than contract, such as quote, order, or opportunity, for eSignature through DocuSign.