---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d73f6763aca60cb1767f815ceac4441e18c6bbeefebd0e5837cdc3307cc29ab
title: RevSignaling Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/apex-reference/ns-revsignaling/apex-namespace-revsignaling.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-revsignaling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cae43a330783b50b25886e9fbab292efb64b0639164a8a2331169d9190db681a
products:
  - Revenue Cloud
---

# RevSignaling Namespace

The RevSignaling Namespace includes properties and methods to extend the standard procedure plan implementation through custom logic. Using this extension support, you can tailor implementations to your unique requirements.

## Usage

To use this namespace, enable the **Procedure Plan Orchestration for Pricing** toggle from the Revenue Settings page from Setup.

The `RevSignaling` namespace includes these classes.

-   **[ProcedurePlan Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsignaling/procedureplan/apex-class-revsignaling-procedureplan.md#procedureplan-class)**  


    Represents the instance of the current pricing procedure plan that you're working on.

-   **[SignalingApexProcessor Interface](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsignaling/signalingapexprocessor/apex-interface-revsignaling-signalingapexprocessor.md#signalingapexprocessor-interface)**  


    Defines the context-driven orchestration logic based on procedure plan instance and contextual instance.

-   **[TransactionRequest Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsignaling/transactionrequest/apex-class-revsignaling-transactionrequest.md#transactionrequest-class)**  


    Represents the transaction request to the signaling Apex processor.

-   **[TransactionResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsignaling/transactionresponse/apex-class-revsignaling-transactionresponse.md#transactionresponse-class)**  


    Represents the transaction response from the signaling Apex processor.

-   **[TransactionStatus Enum](https://developer.salesforce.com/docs/revenue/revenue-management/ns-revsignaling/transactionstatus/apex-enum-revsignaling-transactionstatus.md)**  


    Specifies the status of the transaction request.


