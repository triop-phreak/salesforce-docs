---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f42437b9afb98e1764aa194eba41d7d04d592e8a32d6d97ce2090af72f8e1bb
title: Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-triggers.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 689de4badca92751c2dde193a041b16cca6c3b11e631b42133f47302bca9f24a
products:
  - Salesforce Platform
---

# Triggers

Apex can be invoked by using _triggers_. Apex triggers enable you to perform custom actions before or after changes to Salesforce records, such as insertions, updates, or deletions.

A trigger is Apex code that executes:

- Before or after an insert operation
- Before or after an update operation
- Before or after a delete operation
- Before or after a merge operation
- Before or after an upsert operation
- After an undelete operation

An Apex trigger can also execute after the undelete operation.

For example, you can have a trigger run before an object's records are inserted into the database, after records have been deleted, or even after a record is restored from the Recycle Bin.

You can define triggers for top-level standard objects that support triggers, such as a Contact or an Account, some standard child objects, such as a CaseComment, and custom objects. To define a trigger, from the object management settings for the object whose triggers you want to access, go to Triggers.

There are two types of triggers.

- _Before triggers_ are used to update or validate record values before they’re saved to the database.
- _After triggers_ are used to access field values that are set by the system (such as a record's `Id` or `LastModifiedDate` field), and to affect changes in other records, such as logging into an audit table or firing asynchronous events with a queue. The records that fire the _after trigger_ are read-only.

Triggers can also modify other records of the same type as the records that initially fired the trigger. For example, if a trigger fires after an update of contact `A`, the trigger can also modify contacts `B`, `C`, and `D`. Because triggers can cause other records to change, and because these changes can, in turn, fire more triggers, the Apex runtime engine considers all such operations a single unit of work and sets limits on the number of operations that can be performed to prevent infinite recursion. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/limits/apex-gov-limits.md).

Additionally, if you update or delete a record in its before trigger, or delete a record in its after trigger, you will receive a runtime error. This includes both direct and indirect operations. For example, if you update account `A`, and the before update trigger of account `A` inserts contact `B`, and the after insert trigger of contact `B` queries for account `A` and updates it using the DML `update` statement or database method, then you are indirectly updating account `A` in its before trigger, and you will receive a runtime error.

## Implementation Considerations

Before creating triggers, consider the following:

- `upsert` triggers fire both before and after `insert` or before and after `update` triggers as appropriate.
- `merge` triggers fire both before and after `delete` for the losing records, and both before and after `update` triggers for the winning record. See [Triggers and Merge Statements](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-merge-statements.md).
- Triggers that execute after a record has been undeleted only work with specific objects. See [Triggers and Recovered Records](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-recovered-records.md).
- Field history is not recorded until the end of a trigger. If you query field history in a trigger, you don’t see any history for the current transaction.
- Field history tracking honors the permissions of the current user. If the current user doesn’t have permission to directly edit an object or field, but the user activates a trigger that changes an object or field with history tracking enabled, no history of the change is recorded.
- Callouts must be made asynchronously from a trigger so that the trigger process isn’t blocked while waiting for the external service's response. The asynchronous callout is made in a background process, and the response is received when the external service returns it. To make an asynchronous callout, use asynchronous Apex such as a future method. See [Invoking Callouts Using Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/callouts/apex-callouts.md) for more information.
- In API version 20.0 and earlier, if a Bulk API request causes a trigger to fire, each chunk of 200 records for the trigger to process is split into chunks of 100 records. In Salesforce API version 21.0 and later, no further splits of API chunks occur. If a Bulk API request causes a trigger to fire multiple times for chunks of 200 records, governor limits are reset between these trigger invocations for the same HTTP request.

- [Bulk Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-bulk.md)

- [Trigger Syntax](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-syntax.md)

- [Trigger Context Variables](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-context-variables.md)


    All triggers define implicit variables that allow developers to access run-time context. These variables are contained in the `System.Trigger` class.

- [Context Variable Considerations](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-context-variables-considerations.md)

- [Common Bulk Trigger Idioms](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-bulk-idioms.md)

- [Defining Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-defining.md)


    Trigger code is stored as metadata under the object with which they are associated.

- [Triggers and Merge Statements](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-merge-statements.md)

- [Triggers and Recovered Records](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-recovered-records.md)

- [Triggers and Order of Execution](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-order-of-execution.md)


    When you save a record with an `insert`, `update`, or `upsert` statement, Salesforce performs a sequence of events in a certain order.

- [Operations That Don't Invoke Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-ignoring-operations.md)


    Some operations don’t invoke triggers.

- [Entity and Field Considerations in Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-fields-not-updated.md)


    When you create triggers, consider the behavior of certain entities, fields, and operations.

- [Triggers for Chatter Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-fields-not-updated-chatter.md)


    You can write triggers for the FeedItem and FeedComment objects.

- [Trigger Considerations for Knowledge Articles](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-knowledge-considerations.md)


    You can write triggers for KnowledgeArticleVersion objects. Learn when you can use triggers, and which actions don’t fire triggers, like archiving articles.

- [Trigger Exceptions](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-exceptions.md)

- [Trigger and Bulk Request Best Practices](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers-bestpract.md)
