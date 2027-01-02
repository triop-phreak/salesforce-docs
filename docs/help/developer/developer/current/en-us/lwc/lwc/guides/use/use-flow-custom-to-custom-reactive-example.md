---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: def0df20723a4562135a9515fddbc38d5e1210f3ace57184915794757033dc61
title: "Example: Custom Lightning Web Component to Custom Lightning Web Component"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-to-custom-reactive-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-to-custom-reactive-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54d2fa21706756fe729ff105641436a7c5791a3775a0b7b8f6dca174d10261e2
products:
  - Salesforce Platform
---
# Example: Custom Lightning Web Component to Custom Lightning Web Component

Make a custom lightning web component react to another custom component.

This example assumes both the `customText` component and the `colorName`component have been added to the Flow Builder. The `customText`component is used to control `colorName` component.

1.  Add the `customText` component and the `colorName` component and provide labels for each.
2.  In the `colorName` component’s Name of Color field, choose the `customText` component as the source.

Any changes made to the `customText` component are automatically reflected in the color public field inside of `colorName`. For example, entering `magenta` into the `customText` input results in the `colorName` displaying the color name styled with the same color, magenta.
