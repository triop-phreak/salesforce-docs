---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 219194d9e15961527bc319a8bb30cb97ff62a58b1c68d7b05b0629f938348ab1
title: Editing Names of Schema Elements
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/datagraph/edit-elements-names.md
canonical_url: https://docs.mulesoft.com/datagraph/edit-elements-names
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1db2c7d0dbb47fe23553e87fae59a6492386607ddcb0f00224120705103d1179
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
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

Before editing the name of an element, be sure to [make it visible](https://docs.mulesoft.com/datagraph/manage-elements-visibility).

To edit the name of a schema element:

1.  Navigate to object type, field, or method, and click **Rename**.

2.  In the **Change to:** field, add the new name, and click **Confirm**.

3.  If you want to reset to the element to its default, click **Rename** again, and then click
    **Reset name to default**.
