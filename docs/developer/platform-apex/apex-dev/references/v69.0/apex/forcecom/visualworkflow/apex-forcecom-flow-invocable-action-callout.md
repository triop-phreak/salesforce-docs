---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5caed15ddf84e44a4e88cab643dcf98b52dad8eace08c75bf3b0a7407078695d
title: Making Callouts to External Systems from Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/visualworkflow/apex-forcecom-flow-invocable-action-callout.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-flow-invocable-action-callout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06ac18271de0ff832c7aeac2641ce54974450bef028c5fc12faac91712d50fd9
products:
  - Salesforce Platform
---

# Making Callouts to External Systems from Invocable Actions

When you define a method that runs as an invocable action in a screen flow and makes a callout to an external system, use the `callout` modifier.

When the method is executed as an invocable action, screen flows use this modifier to determine whether the action can be executed safely in the current transaction. Flow admins can configure the action to let the flow decide whether to execute the action in a new transaction or the current one.

When all of these conditions are met, the flow commits the current transaction, starts a new transaction, and makes the call to an external system safely.

- The method's callout modifier is `true`.
- The action's Transaction Control setting in a screen flow is configured to let the flow decide.
- The current transaction has uncommitted work.

If any of these conditions are true, the flow executes the action in the current transaction.

- The callout modifier is `false`.
- The action is executed by a non-screen flow.
- The current transaction doesn’t have uncommitted work.

**See Also**

- [InvocableMethod Annotation](https://developer.salesforce.com/docs/platform/apex-dev/classes/apex-classes-annotation-invocablemethod.md)
