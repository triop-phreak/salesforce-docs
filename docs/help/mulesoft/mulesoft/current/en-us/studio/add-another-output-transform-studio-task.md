---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b736b7000faa0263fb382042097e5ddc2f0124cea7974fa9e69f859cd64f46b2
title: Add Another Output to the Transform Message Component
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/add-another-output-transform-studio-task.md
canonical_url: https://docs.mulesoft.com/studio/add-another-output-transform-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e5f63e50486020ea091d13c98fff0bd237b9f72bd6b7884b34403c6910823c30
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Add Another Output to the Transform Message Component

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A single Transform Message component can shape different output parts, such as the payload, a flow
variable, or a property. You must define each output part in a separate DataWeave code, written out
in a separate tab of the Transform pane. For example: if one tab defines the payload, and another an
outbound property, both are parts of the same output Mule message.

To add a new output:

1.  Click the **Add new target** button
    ![Add new target icon](/mulesoft/current/en-us/studio/_images/using-dataweave-in-studio-34a3e.png).

2.  Specify where in the output Mule message to place the result of this new DataWeave transform. In
    case you’re creating a new variable or property, you must also set a name for it.

    ![The new-target window with options to select a variable name and source code](/mulesoft/current/en-us/studio/_images/dw-new-variable.png)

> [!NOTE] Execution order of multiple outputs can vary. Ensure each transformation is independent of
> the order of execution and the other outputs.

## See Also

- [Transform Message Component](https://docs.mulesoft.com/studio/transform-message-component-concept-studio)

- [Change the Target Output of a Transformation](https://docs.mulesoft.com/studio/change-target-output-transformation-studio-task)

- [Mule Message Structure](https://docs.mulesoft.com/mule-runtime/latest/about-mule-message)

- [DataWeave language](https://docs.mulesoft.com/mule-runtime/latest/dataweave)
