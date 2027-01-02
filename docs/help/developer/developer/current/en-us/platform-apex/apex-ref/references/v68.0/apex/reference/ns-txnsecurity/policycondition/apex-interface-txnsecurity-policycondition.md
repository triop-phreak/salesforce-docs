---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ec73aee0ec2640d629a4c5cc1acde4c83eca2e7c146c34157a7027cb4297a7
title: PolicyCondition Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-txnsecurity/policycondition/apex-interface-txnsecurity-policycondition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-txnsecurity-policycondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaccdc43c10333936f98243bf30423695070b1bd367b280f8d08ec908cfe8bdd
products:
  - Salesforce Platform
---

# PolicyCondition Interface

Apex interface that allows an implementing class to specify actions to take when certain events occur based on a transaction security policy.

## Namespace

[TxnSecurity](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-txnsecurity.md)

## Usage

**tip:** The `PolicyCondition` interface applies only to Legacy Transaction Security, which is a retired feature as of Summer '20. Use the `EventCondition` interface instead of the `PolicyCondition` interface.

The `evaluate` method is called upon the occurrence of an event monitored by a transaction security policy. A typical implementation first selects the item of interest from the event. Then the item is tested to see if it meets the condition being monitored. If the condition is met, the method returns `true`.

For example, imagine a transaction security policy that checks for the same user logging in more than once. For each login event, the method would check if the user logging in already has a login session in progress, and if so, `true` is returned.

We recommend having test classes for the policy condition interface to ensure it works correctly. Testing is required regardless of whether the policy is moved from a sandbox to production, with a change set, or some other way. For example, test your policies in your development environment before moving the policies to production.

Don’t include DML statements in your custom policies because they can cause errors. When you send a custom email via Apex during transaction policy evaluation, you get an error, even if the record isn’t explicitly related to another record. For more information, see [Apex DML Operations](https://developer.salesforce.com/docs/platform/apex-ref/dml/apex-dml-section.md) in the *Apex Reference Guide*.

-   **[PolicyCondition Methods](#policycondition-methods)**  


## PolicyCondition Methods

The following is the method for `PolicyCondition`.

-   **[evaluate(event)](#evaluateevent)**  


    Evaluates an event against a transaction security policy. If the event triggers the policy, `true` is returned.


### evaluate(event)

Evaluates an event against a transaction security policy. If the event triggers the policy, `true` is returned.

#### Signature

`public Boolean evaluate(TxnSecurity.Event event)`



#### Parameters

-   **_event_**:

    Type: [TxnSecurity.Event](https://developer.salesforce.com/docs/platform/apex-ref/references/event/apex-class-txnsecurity-event.md#event-class)

    The event to check against the transaction security policy.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

When the policy is triggered, `True` is returned. For example, let’s suppose the policy is to limit users to a single login session. If anyone tries to log in a second time, the policy’s action requires that they end their current session. The policy also sends an email notification to the Salesforce admin. The `evaluate()` method only checks the login event, and returns `True` if it’s the user’s second login. The Transaction Security system performs the action and notification, and not the `evaluate()` method.

