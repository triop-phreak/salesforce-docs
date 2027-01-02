---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c756af19140047307a3c006b64e08425ffab680750fe50b48e0e8252c857541
title: Static Analyzer Validation Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-validate-lwc-offline-rules.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49ec86e3e1e33868dccc67373056082de18a8e00fdda8b5800182a9e9948e848
products:
  - Mobile App
---

# Static Analyzer Validation Rules

The static analyzer validates that various code constructs and references in Lightning web components, such as wire decorators and server calls, support offline priming. The majority of the rules focus on determining whether all code dependencies, such as imports and modules, can be resolved; or on correct usage of offline-compatible wire adapters.

Using a wire provides an efficient and mostly transparent mechanism to deliver required data for a given set of Lightning web components. Today, not all wire adapters are enabled for offline use, and even those that are must be used correctly to work while offline. Without a properly formatted wire, the number of network requests increases, components render slowly, and performance suffers.

For offline support, mobile apps at Salesforce use these wires to ensure the correct data for each record and its components are always ready to use. A wire that doesn’t align with the validation rules defined in this package can result in features implemented with Lightning web components not working correctly when offline.

For more information on wires and how to use them, see [Use the Wire Service to Get Data](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.data_wire_service) in the _Lightning Web Components Developer Guide_.
