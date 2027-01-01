---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe943c8bcfd7549898f49dc456755f6f2bb743520d4199831a4c2cb4d74910aa
title: Aura Support in Lightning Out 2.0 (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lc_lightning_out_aura_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lightning_out_aura_support.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a491e3d5f7d4b0ab3858e4107b9a8ca61a2d706232e15d37f87227cd08a36c8a
description: Embed existing Aura components securely on external sites without loading the Aura runtime on the host page. Your components run in a sandboxed iframe with full security isolation, so host-page scripts can't access Salesforce session data. Aura interop is generally available for existing Lightning Out (Beta) customers who complete the Lightning Adoption Program (LAP) enablement process on a case-by-case basis.
products:
  - Cross Cloud
release: "262"
---
# Aura Support in Lightning Out 2.0 (Generally Available)

Embed existing Aura components securely on external sites without loading the Aura runtime on the host page. Your components run in a sandboxed iframe with full security isolation, so host-page scripts can't access Salesforce session data. Aura interop is generally available for existing Lightning Out (Beta) customers who complete the Lightning Adoption Program (LAP) enablement process on a case-by-case basis.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Aura support in Lightning Out 2.0 is available only to existing Lightning Out (Beta) customers and is enabled through the LAP gate framework on a case-by-case basis. Aura interop isn't available for new customers. Use Lightning web components (LWC) for all new development. Salesforce is investing in LWC as the standard component model, and support for the Aura framework will continue to decrease over time.

**Who:** To use Aura interop, your org needs the `AuraLightningOutPermission` permission, granted through the Lightning Adoption Program, and the `AuraLightningOutAccess` preference enabled in Setup. A Salesforce admin submits the LAP request for `AuraLightningOutPermission`. After Salesforce grants the permission, users with Setup access open Aura Support Settings and enable `AuraLightningOutAccess`. Keep the LAP case ID with your change record for support purposes.

**How:** Register Aura components in your Lightning Out 2.0 app, use the Lightning Out 2.0 bundle and frontdoor-based authentication on the host page, and load components through the Lightning Out 2.0 flow. Mirror attributes and events on the `aura-interop` host element, not on the inner Aura root. For complete setup instructions, see [Set Up Aura Components for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_aura_setup.htm&type=5&language=en_US). The Aura Lightning Out 2.0 path automatically bundles Salesforce Lightning Design System (SLDS) styles inside the iframe. Avoid loading a separate copy of SLDS on the host page.