---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48a72aa9cfcb17d882a77703b0ed94db3fb1207dd1316c23b6844e16d3d77360
title: Offline Considerations and Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/considerations/considerations-and-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-and-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5fae69dd5e21d13cc31f406389c04a31b340b9a0185e8dfa33d98d51585a49a
products:
  - Mobile App
---

# Offline Considerations and Limitations

LWC Offline is designed to let you build great apps that can function without a network connection, but it’s _not_ the full Salesforce service. Lightning web components have a number of limitations when used offline, including missing capabilities, reduced performance, and software defects (bugs). Keep these limitations in mind as you design and develop your offline customizations.

- **[General Considerations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-general.md)**


    Consider these general details when planning your Lightning web components development efforts.

- **[Considerations for Field Service Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-app-sfs.md)**


    The following considerations apply to LWC Offline when you run your components in the Field Service Mobile app.

- **[Base Components Support](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-base-components-support.md)**


    Base components are described in the Lightning Web Components Reference. All components are reviewed for correct behavior in LWC Offline-enabled mobile apps.

- **[Modules Support](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-modules-support.md)**


    Lightning web component modules in the `lightning` namespace are described in the Component Reference in the Lightning Web Components Developer Guide. Modules scoped with `@salesforce` are described in `@salesforce` Modules in the Lightning Web Components Developer Guide. All modules are being reviewed for correct behavior in LWC Offline-enabled mobile apps.

- **[Wire Adapters Support](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-wire-adapters-support.md)**


    Lightning web component wire adapters and JavaScript functions are described in “`lightning/ui*Api` Wire Adapters and Functions” in the *Lighting Web Components Developer Guide*.

- **[Entity Support](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-entity-support.md)**


    LWC Offline uses the UI-API to access entity data. The UI-API supports a long list of standard entities, and all custom entities.

- **[Metadata and Custom Metadata Types Support](https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-metadata-support.md)**


    LWC Offline uses the UI-API to access standard metadata.
