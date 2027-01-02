---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9f29a462dc8bd8b12160791938458ed812783cdebcaa07c17fb24bf1794f743
title: Define Input and Output Structure of a Transformation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/input-output-structure-transformation-studio-task.md
canonical_url: https://docs.mulesoft.com/studio/input-output-structure-transformation-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9c1705c3867f1d51212a65b1fe9db37de5fb41df611e07d2043b4ffe071e880a
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Define Input and Output Structure of a Transformation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Define the input and output structure of a transformation so that the Transform Message component
knows which fields are available when you construct mappings by drag and drop in the graphical view.

If you plan to create your transformation entirely by writing DataWeave code, you can skip defining
input and output and reference elements directly.

## Define Data Structure on Other Components

1.  Make sure that all other elements in the flow are fully configured.

    When input and output of a component can be predicted based on its configuration, these are
    exposed to the rest of the flow. For example, when a Salesforce connector is configured to carry
    out a specific operation, its output structure is known and exposed.

2.  If input or output of certain components can’t be predicted, manually define the output and
    input of key components via their Metadata Tab.

    For example, an HTTP listener might receive requests containing any payload.

## Define Data Structure in Transform Message Component

1.  Right click on the root of the input or the output tree, then select Set Metadata.

2.  Manually define the data structure.

## Define Data Structure Via XML

See [DataWeave XML Reference](https://docs.mulesoft.com/mule-runtime/latest/transform-dataweave-xml-reference).

## Reader Configuration

In case your input needs to be parsed in a special way, you can set up certain properties for the
reader object. Each input format has different configurable properties, or none. There are two ways
to set these listed below.

- Configure other components on the flow, by accessing their corresponding Metadata tab.

- On the Transform Message component, right click on the root of the input pane and select **Reader
  Configuration**

  ![A menu with a button labeled Reader Configuration](/mulesoft/current/en-us/studio/_images/dw-reader-configuration-select.png)

  > [!NOTE] This option only exists if the selected data type format allows for configurable reader
  > properties. If the payload is of type `unknown`, you must change its type first.

For a detailed reference of what properties can be set in the Reader Configuration of each format,
see the corresponding **reader properties** section:

- [CSV](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#csv)

- [XML](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#xml)

- [Flat File](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#flat-file)

> [!NOTE] You can also add this information through properties in the XML source of your Mule
> project.

## Writer Configuration

In case your output needs to be constructed in a special way, you can set up certain properties of
the writer object. Each output format has different configurable properties, or none.

These properties must be written on the `%output` directive of your DataWeave code.

For a detailed reference of what properties can be set in the Writer Configuration of each format,
see the corresponding **reader properties** section:

- [CSV](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#csv)

- [XML](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#xml)

- [JSON](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#json)

- [Flat File](https://docs.mulesoft.com/dataweave/latest/dataweave-formats#flat-file)

## See Also

- [Workflow: Create a Mapping](https://docs.mulesoft.com/studio/workflow-create-mapping-ui-studio)

- [Transform Message Component](https://docs.mulesoft.com/studio/transform-message-component-concept-studio)

- [DataWeave Language](https://docs.mulesoft.com/mule-runtime/latest/dataweave)

- [DataWeave Types](https://docs.mulesoft.com/dataweave/latest/dataweave-types)

- [DataWeave Formats](https://docs.mulesoft.com/dataweave/latest/dataweave-formats)

- [DataWeave XML reference](https://docs.mulesoft.com/mule-runtime/latest/transform-dataweave-xml-reference)
