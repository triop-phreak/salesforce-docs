---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb41151b04c4203088a70a2971fd290245f8ed16a1ed8abe49d4bd438e2ba9db
title: Compare a Custom Property Editor to a Standard Property Editor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-property-editor-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39beb01ff8e3bf9ecbc7e523d9fd562055f98e9fff8a4b66ef00c8e8018b891a
products:
  - Salesforce Platform
---
# Compare a Custom Property Editor to a Standard Property Editor

Without a custom property editor, when an admin configures a custom flow screen component or invocable action in Flow Builder, the UI is composed of text boxes or combo boxes for the component’s input values. The UI of a custom property editor can be composed of any input component and can use custom styling. This example shows a custom flow screen component with no custom property editor. The component shows text boxes and combo boxes for input attributes that pass data into the flow.

![Flow screen component without a custom property editor](https://developer.salesforce.com/media/flow_custom_property_editor_none.png)

Instead, create a custom property editor that provides a simplified experience for an admin. This example shows a custom flow screen component with a custom property editor that uses custom labels and a slider component for the input values.

![Flow screen component with a custom property editor that includes a slider component to set an input value](https://developer.salesforce.com/media/flow_custom_property_editor_volume.png)
