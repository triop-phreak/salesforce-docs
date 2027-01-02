---
product: DataGraph
---

# Editing Names of Schema Elements

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When you add APIs to the unified schema, can rename fields, types, and query methods so they’re more
useful to those consuming the unified schema, or so you can resolve conflicts between elements.

If you attempt to rename a type in an API that is merged with a type in the unified schema, you will
undo the merge. Likewise, modifying the name of a field that you’ve configured as a primary key will
break the link or merge associated with that primary key. When renaming fields or query methods,
ensure that you are not breaking existing collaborations on those elements.

Before editing the name of an element, be sure to [make it visible](manage-elements-visibility).

To edit the name of a schema element:

1.  Navigate to object type, field, or method, and click **Rename**.

2.  In the **Change to:** field, add the new name, and click **Confirm**.

3.  If you want to reset to the element to its default, click **Rename** again, and then click
    **Reset name to default**.
