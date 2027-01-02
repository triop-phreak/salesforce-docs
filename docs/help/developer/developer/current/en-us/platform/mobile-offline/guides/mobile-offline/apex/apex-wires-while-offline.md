---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4aa79f9e1976f37ebaafa2bf6978b6e4e856df5b1ce64e8c52cbbedf2bc2ad84
title: Apex Wires While Offline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-wires-while-offline.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-wires-while-offline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a2c5ea95fbbaa6b1d25e1e046b4abbc8bc27a15052cfd4bae51be93451f0873
products:
  - Mobile App
---

# Apex Wires While Offline

Lightning web components that wire properties or functions to Apex methods continue to provide cached values from the durable store, if available.

If the result of an Apex method hasn’t been retrieved previously and saved to the durable store, an error is returned. The correct way to handle the error depends on whether the Apex method is wired to a property or a function.

When using a property, the wire service either provisions the results to the \<property>`.data` property, or returns an error to the \<property>`.error` property. Use an `if:true` directive in your component template to check for the presence of each, and render the appropriate output. Changes to \<property> trigger a re-render of your component with new values.

With a function, the wire service provisions results to the wired function via an object with either an error or data property. Check for the presence of each in your JavaScript function, and set an appropriate property of your component. This triggers a re-render of your component with new values.

Example code for each of these approaches is available in [Wire Apex Methods to Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.apex_wire_method) in the _Lightning Web Components Developer Guide_.
