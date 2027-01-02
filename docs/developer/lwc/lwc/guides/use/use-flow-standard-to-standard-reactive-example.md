---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516a4c8f2e289ef334e9b302406b5f17a6daccd36a29049c0db770e087023993
title: "Example: Standard Flow Component to Standard Flow Component"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-standard-to-standard-reactive-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-standard-to-standard-reactive-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcde271dec9ead62164fbd7205f7c8ad88b5a7a6daf87142f67d6e429ac6294e
products:
  - Salesforce Platform
---
# Example: Standard Flow Component to Standard Flow Component

Using your standard Flow components is the simplest way to achieve reactivity.

With standard Flow components, you add the components, provide API names for each and a label (if required), identify the source and reactive component, then save and run the flow.

To make a Name component’s First Name field react to and display all text input from a Text component:

1.  From your flow, add the `Text` component and `Name` component and provide the labels for each.
2.  In the `Name` component’s First Name’s source field, choose the `Text` component as the source. The source can be any component of the same type, in this case, the Text component’s type and the Name component’s First Name field are of type String.
3.  Save and run the Flow, and in the `Text` component’s input, type, `This is Reactivity`. After each character is typed, the First Name field updates immediately.
