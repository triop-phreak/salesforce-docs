---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55fa1bae5a2d7fcc42e91c8a7fcfb68528393f0593cf9734bcdcef2814ad6ab2
title: TransactionRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/apex-reference/ns-revsignaling/transactionrequest/apex-class-revsignaling-transactionrequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsignaling-transactionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaabd3ec1b4d601d989b86ddfc2bfc97aab51fc94e70f0d8e7637798246d3d91
products:
  - Revenue Cloud
---

# TransactionRequest Class

Represents the transaction request to the signaling Apex processor.

## Namespace

[RevSignaling](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsignaling.md)

-   **[TransactionRequest Constructors](#transactionrequest-constructors)**  

    Learn more about the available constructors with the TransactionRequest class.

-   **[TransactionRequest Properties](#transactionrequest-properties)**  

    Learn more about the properties that are available with the TransactionRequest class.

## TransactionRequest Constructors

Learn more about the available constructors with the TransactionRequest class.

The `TransactionRequest` class includes these constructors.

-   **[TransactionRequest(procedurePlanInstance, ctxInstanceId)](#transactionrequestprocedureplaninstance-ctxinstanceid)**  

    Creates an instance of the TransactionRequest class to specify the procedure plan and context instance ID.

### `TransactionRequest(procedurePlanInstance, ctxInstanceId)`

Creates an instance of the TransactionRequest class to specify the procedure plan and context instance ID.

#### Signature

`public TransactionRequest(RevSignaling.ProcedurePlan procedurePlan, String ctxInstanceId)`


#### Parameters

**_procedurePlan_**

Type: [RevSignaling.ProcedurePlan](https://developer.salesforce.com/docs/revenue/revenue-management/procedureplan/apex-class-revsignaling-procedureplan.md#procedureplan-class)

Instance of the procedure plan.

**_ctxInstanceId_**

Type: String

ID of the context.

## TransactionRequest Properties

Learn more about the properties that are available with the TransactionRequest class.

The `TransactionRequest` class includes these properties.

-   **[ctxInstanceId](#ctxinstanceid)**  

    Set the context ID.

-   **[procedurePlanInstance](#procedureplaninstance)**  

    Set the instance of the procedure plan.

### `ctxInstanceId`

Set the context ID.

#### Signature

`public String ctxInstanceId {get; set;}`


#### Property Value

Type: String

### `procedurePlanInstance`

Set the instance of the procedure plan.

#### Signature

`public RevSignaling.ProcedurePlan procedurePlanInstance {get; set;}`


#### Property Value

Type: [RevSignaling.ProcedurePlan](https://developer.salesforce.com/docs/revenue/revenue-management/procedureplan/apex-class-revsignaling-procedureplan.md#procedureplan-class)
