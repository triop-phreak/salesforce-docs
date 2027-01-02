---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f03928d3323217aad132d78149d5a70a9e49faa5b5945769e1cd3d53a4619c96
title: Set Up Your Screen Flow Components for Reactivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-screen-reactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-reactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56823f8c37aef09370699bc293eef28968a3f3c3557ee2da75f446f45dff2629
products:
  - Salesforce Platform
---
# Set Up Your Screen Flow Components for Reactivity

Screen flow reactivity means making your screen flow component changes affect another same-screen component.

Before adding and configuring a custom Lightning web component in the Flow builder, create your custom LWCs.

If you plan on building reactive screen components or using supported components, you'll need to understand the considerations for each. Reactivity involves:

- Identifying which screen component is the source and which component is reactive.
- Understanding the different interactions for each set of components.
