---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c1adc19d1277b8e0115e594eb82aa80fbd020d4c3c99e8b5e17b13e90f7c351
title: SequencingWithoutAura Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/sequencingwithoutaura/apex-connectapi-sequencingwithoutaura-static-methods.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-sequencingwithoutaura-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 498f26fbfc213a8b3b9f177ed45b60675bcc62869117b9a78f8646db302a0ae5
products:
  - Revenue Cloud
---

# SequencingWithoutAura Class

Manage invoice sequencing processes by using the SequencingWithoutAura class.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## SequencingWithoutAura Methods

These methods are for `SequencingWithoutAura`. All methods are static.

-   **[reconcileSequences(sequenceGapReconciliationInputRepresentation)](#reconcilesequencessequencegapreconciliationinputrepresentation)**  


    Restore a missing sequence value identified by using this API in gapless-enabled sequences. This sequence value can be used later in the subsequent sequence policy numbering, ensuring there are no gaps.

-   **[sequenceAssignment(sequencesAssignmentInputRepresentation)](#sequenceassignmentsequencesassignmentinputrepresentation)**  


    Assign sequence pattern values to objects based on the configured sequence policy.


### `reconcileSequences(sequenceGapReconciliationInputRepresentation)`

Restore a missing sequence value identified by using this API in gapless-enabled sequences. This sequence value can be used later in the subsequent sequence policy numbering, ensuring there are no gaps.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.sequenceGapReconciliationOutputRepresentation reconcileSequences(ConnectApi.sequenceGapReconciliationInputRepresentation sequenceGapReconciliationInputRepresentation)`



#### Parameters

**_sequenceGapReconciliationInputRepresentation_**

Type: [`ConnectApi.SequenceGapReconciliationInputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-sequence-gap-reconciliation.md)

The details of the input used to identify and reconcile gaps in sequence values based on the sequence policy or target object.

#### Return Value

Type: [`ConnectApi.SequenceGapReconciliationOutputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-sequence-gap-reconciliation-output.md)

#### Usage

You need the Billing Admin permission set to use this method.

### `sequenceAssignment(sequencesAssignmentInputRepresentation)`

Assign sequence pattern values to objects based on the configured sequence policy.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SequencesAssignmentOutputRepresentation sequenceAssignment(ConnectApi.SequencesAssignmentInputRepresentation sequencesAssignmentInputRepresentation)`



#### Parameters

**_sequencesAssignmentInputRepresentation_**

Type: [`ConnectApi.SequencesAssignmentInputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-sequences-assignment.md)

The details of the target objects to which the sequence pattern values are assigned.

#### Return Value

Type: [`ConnectApi.SequencesAssignmentOutputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-sequences-assignment-output.md)

#### Usage

You need the Billing Admin permission set to use this method.

