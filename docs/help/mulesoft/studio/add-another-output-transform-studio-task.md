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
    ![Add new target icon](_images/using-dataweave-in-studio-34a3e.png).

2.  Specify where in the output Mule message to place the result of this new DataWeave transform. In
    case you’re creating a new variable or property, you must also set a name for it.

    ![The new-target window with options to select a variable name and source code](_images/dw-new-variable.png)

> [!NOTE] Execution order of multiple outputs can vary. Ensure each transformation is independent of
> the order of execution and the other outputs.

## See Also

- [Transform Message Component](transform-message-component-concept-studio)

- [Change the Target Output of a Transformation](change-target-output-transformation-studio-task)

- [Mule Message Structure](../mule-runtime/latest/about-mule-message)

- [DataWeave language](../mule-runtime/latest/dataweave)
