---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59457e3b4fed4621812065c1ec6110c8e9098c9689bf58f4941128239b2affd5
title: Graphically Construct a Mapping
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/graphically-construct-mapping-studio-task.md
canonical_url: https://docs.mulesoft.com/studio/graphically-construct-mapping-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78d15baa387f288aff58bdd3a0a84cee1b931885b1d3936ffe959da14a7283a1
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Graphically Construct a Mapping

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the graphical UI of the Transform Message component to map fields and structures and to set
fixed values or functions. Studio adds the necessary lines to your DataWeave code for each action.

## Map a Field

Drag an element on the input structure over to another on the output structure, this casts a line
that joins them.

![A diagram illustrates the process of converting a JSON payload to a string output](/mulesoft/current/en-us/studio/_images/using-dataweave-in-studio-8e6e0.png)

## Map a Structure

Drag a high-level structure that contains lists of elements or inner fields onto another in the
output. This creates a shaded region covering all the mapped structure. Fields that have identical
names in these structures are automatically mapped too.

![A diagram that displays the data fields for items and their respective data types](/mulesoft/current/en-us/studio/_images/using-dataweave-in-studio-6b171.png)

## Set a Fixed Value or Function

1.  Double click on a field in the output tree. This adds a function icon
    ![A  dot next to the letters f and x](/mulesoft/current/en-us/studio/_images/using-dataweave-in-studio-66cdc.png) next to it.

2.  A new line is added to the DataWeave code that assigns a default `null` value to the field. This
    line is highlighted. Change its value to anything you want.

    ![Code displaying a null text value within a JSON object](/mulesoft/current/en-us/studio/_images/dw-click.png)

    You can add:

    - A fixed string value by using " ".

    - A reference to an input field.

    - A DataWeave statement that includes functions.

## See Also

- [Transform Message Component](https://docs.mulesoft.com/studio/transform-message-component-concept-studio)

- [Workflow: Create a Mapping](https://docs.mulesoft.com/studio/workflow-create-mapping-ui-studio)

- [DataWeave language](https://docs.mulesoft.com/mule-runtime/latest/dataweave)
