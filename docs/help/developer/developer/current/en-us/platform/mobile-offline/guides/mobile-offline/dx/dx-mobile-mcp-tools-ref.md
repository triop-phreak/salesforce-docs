---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6409c6809e29599146cfafbbaa19103d00b4f682a0ad2aa3de19bc3854fc62a4
title: Mobile MCP Tools Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-mobile-mcp-tools-ref.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-mcp-tools-ref.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 972f7487c799ba0cb9c80dfd5d040a8cb024505e886e412c1c9362292c3de9db
products:
  - Mobile App
---

# Mobile MCP Tools Reference

Mobile MCP tools for LWC offline and device-native capability development are part of the `mobile` and `mobile-core` toolsets.

## Mobile MCP Tools

The `mobile` toolset provides grounding context for creating Lightning web components that integrate with device-native capabilities.

| tool name                            | toolset  | Description                                                                                                                                                                     |
| ------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `create_mobile_lwc_calendar`         | `mobile` | Provides TypeScript API documentation for Salesforce LWC Calendar Service, offering expert guidance for implementing calendar integration features in Lightning web components. |
| `create_mobile_lwc_contacts`         | `mobile` | Provides TypeScript API documentation for Salesforce LWC Contacts Service, offering expert guidance for implementing contacts management features in Lightning web components.  |
| `create_mobile_lwc_document_scanner` | `mobile` | Provides TypeScript API documentation for Salesforce LWC Document Scanner, offering expert guidance for implementing document scanning features in Lightning web components.    |
| `create_mobile_lwc_geofencing`       | `mobile` | Provides TypeScript API documentation for Salesforce LWC Geofencing Service, offering expert guidance for implementing geofencing features in Lightning web components.         |
| `create_mobile_lwc_nfc`              | `mobile` | Provides TypeScript API documentation for Salesforce LWC NFC Service, offering expert guidance for implementing NFC features in Lightning web components.                       |
| `create_mobile_lwc_payments`         | `mobile` | Provides TypeScript API documentation for Salesforce LWC Payments Service, offering expert guidance for implementing payment processing features in Lightning web components.   |
| `create_mobile_lwc_app_review`       | `mobile` | Provides TypeScript API documentation for Salesforce LWC App Review Service, offering expert guidance for implementing app review features in Lightning web components.         |
| `create_mobile_lwc_ar_space_capture` | `mobile` | Provides TypeScript API documentation for Salesforce LWC AR Space Capture, offering expert guidance for implementing AR space capture features in Lightning web components.     |

## Mobile Core MCP Tools

The `mobile-core` toolset contains a subset of tools from the `mobile`toolset focused on mobile offline compatibility guidance and the most essential mobile native capabilities.

| tool name                           | toolset       | Description                                                                                                                                                                           |
| ----------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `get_mobile_lwc_offline_guidance`   | `mobile-core` | Provides structured review instructions to detect and remediate mobile offline code violations in Lightning web components for Salesforce mobile apps.                                |
| `get_mobile_lwc_offline_analysis`   | `mobile-core` | Analyzes Lightning Web Components for mobile-specific issues and provides detailed recommendations for mobile offline compatibility and performance improvements.                     |
| `create_mobile_lwc_barcode_scanner` | `mobile-core` | Provides TypeScript API documentation for Salesforce LWC Barcode Scanner, offering expert guidance for implementing barcode scanning features in Lightning web components.            |
| `create_mobile_lwc_location`        | `mobile-core` | Provides TypeScript API documentation for Salesforce LWC Location Service, offering expert guidance for implementing location services in Lightning web components.                   |
| `create_mobile_lwc_biometrics`      | `mobile-core` | Provides TypeScript API documentation for Salesforce LWC Biometrics Service, offering expert guidance for implementing biometric authentication features in Lightning web components. |

**See Also**

- [Salesforce Developers: Use Mobile Device Features in Mobile Apps](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/capabilities.htm)
- [Salesforce Developers: lightning/mobileCapabilities Module](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-mobilecapabilities.html)
