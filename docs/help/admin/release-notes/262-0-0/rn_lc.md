---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74aa006da63bfc872b76563788e5e3fe0c78504c4ff85cd28c2ce9c6bfe0658
title: Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9352f675e94aaa8796729ab14de15d51be8c02756f59e782aa493b9324a3046d
description: Local Dev is now called Live Preview. Single Component Live Preview and the Live Preview Visual Studio Code extension for Lightning web components are generally available. Use state managers to centralize and decouple data logic from component presentation. Review new and updated distortions in the Lightning Web Security Distortion Viewer. Preview and test features with Salesforce Release Manager, which is in beta. Update your Lightning Web Components API version to 67.0.
products:
  - Cross Cloud
release: "262"
---
# Lightning Components

Local Dev is now called Live Preview. Single Component Live Preview and the Live Preview Visual Studio Code extension for Lightning web components are generally available. Use state managers to centralize and decouple data logic from component presentation. Review new and updated distortions in the Lightning Web Security Distortion Viewer. Preview and test features with Salesforce Release Manager, which is in beta. Update your Lightning Web Components API version to 67.0.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Looking for [new and changed Lightning web components, Aura components, and Aura component interfaces](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_nc.htm&release=262.0.0&type=5 "Build UI easily with these new and changed resources.")? See the lists of new and changed items at the end of the Development section.

- **[Get the Latest LWC Changes with LWC API Version 67.0](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_versioning.htm&release=262.0.0&type=5)**  
    Update the API version for your components to take advantage of new features and improvements. Versioning ensures that existing components aren’t affected when Salesforce ships new features, bug fixes, and performance improvements that change existing behavior. Versioning also helps Salesforce deprecate legacy features.
- **[Local Dev is Now Live Preview](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_live_preview.htm&release=262.0.0&type=5)**  
    To better reflect the real-time nature of component, Experience site, and Lightning app previews, Local Dev is now called Live Preview.
- **[Preview a Single Lightning Web Component in Your Browser (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_single_component.htm&release=262.0.0&type=5)**  
    Use Single Component Live Preview to run a real-time preview of a Lightning web component in your browser. This feature, which is now generally available, includes some changes since the beta release.
- **[Preview a Single Lightning Web Component in Visual Studio Code (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_vscode_lwc.htm&release=262.0.0&type=5)**  
    To run a real-time preview of a Lightning web component directly inside Visual Studio Code (VS Code) or Code Builder, use the Live Preview VS Code extension. This extension is now generally available for Lightning web components.
- **[Simplify Data Interactions with State Managers for LWC (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_state_management_ga.htm&release=262.0.0&type=5)**  
    Group and manage data and its related logic more effectively within your apps with state managers. This feature, which is now generally available, includes some changes since the beta release.
- **[API Distortion Changes in Lightning Web Security](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lws_distortion_changes.htm&release=262.0.0&type=5)**  
    Lightning Web Security (LWS) includes new security protections with more distortions for web APIs. ESLint rules matching the distortions are also available.
- **[HTMLAnchorElement Distortion Blocks data: URI Scheme](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lws_htmlanchorelement_distortion.htm&release=262.0.0&type=5)**  
    The new distortion on `HTMLAnchorElement.prototype.href` blocks URLs that use the `data:` URI scheme. The `data:` URI scheme can be used to create plain text download links, but that approach raises various security issues. Use the `blob:` URI scheme instead.
- **[Preview Features with Salesforce Release Manager (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager.htm&release=262.0.0&type=5)**  
    With Salesforce Release Manager, your organization can preview and test upcoming features in sandboxes by using the Development (Dev) channel. Salesforce Release Manager accelerates innovation, improves long-term quality, and provides you with greater control over feature consumption. Your feedback helps us improve the feature quality and shape the future of the product.
- **[Load Large Lists Dynamically (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_dynamic_list.htm&release=262.0.0&type=5)**  
    Handle massive amounts of data without slowing down your web browser. Whether you’re showing 50 or 5,000 items, dynamic lists offer a smooth user experience by using virtualization to render items as you scroll.
- **[Get Better Right-to-Left Support](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_rtl.htm&release=262.0.0&type=5)**  
    Enjoy better right-to-left (RTL) support in Lightning Experience for orgs that use an RTL language like Arabic or Hebrew. Improvements include corrections to a wide range of layout, spacing, icon mirroring, border direction, and text alignment.
- **[Improve Encapsulation in Base Components with Internal Method Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_private_methods.htm&release=262.0.0&type=5)**  
    Salesforce is updating the internal implementation of several base Lightning components to use private methods. This effort aligns with modern web standards and doesn't impact the public API of the base components.
- **[Aura Support in Lightning Out 2.0 (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lightning_out_aura_support.htm&release=262.0.0&type=5)**  
    Embed existing Aura components securely on external sites without loading the Aura runtime on the host page. Your components run in a sandboxed iframe with full security isolation, so host-page scripts can't access Salesforce session data. Aura interop is generally available for existing Lightning Out (Beta) customers who complete the Lightning Adoption Program (LAP) enablement process on a case-by-case basis.
- **[Embed Lightning Out 2.0 Components Through Experience Cloud LWR Sites](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lightning_out_experience_sites.htm&release=262.0.0&type=5)**  
    Embed Lightning Out 2.0 components on external pages using Experience Cloud Lightning Web Runtime (LWR) sites. Lightning Out 2.0 now supports Experience Sites (CLWR) for both guest (unauthenticated) and registered (authenticated) user scenarios. Guest user access is available for the Build Your Own (LWR) and Lightning Out templates in Experience Cloud sites. Use an existing CLWR site or create a new one, associate it with your Lightning Out 2.0 app, and publish, then embed your components on any external page.
- **[Convert Lightning Out (Beta) Host Pages to Lightning Out 2.0 Using the MCP Migration Tool (Pilot)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lightning_out_mcp_migration.htm&release=262.0.0&type=5)**  
    Convert your Lightning Out (Beta) host pages to Lightning Out 2.0 with less manual rewriting. The Model Context Protocol (MCP) migration tool in the Salesforce DX MCP server encodes differences between loaders, `$Lightning` calls, and frontdoor-based authentication. AI-assisted clients connected to the Salesforce DX MCP server propose updated HTML and JavaScript. You still need administrator access for org configuration in Setup.
- **[Control Partitioned SID Cookies for the Lightning Domain in Session Settings](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lightning_out_chips.htm&release=262.0.0&type=5)**  
    Keep embedded Lightning experiences working as browsers limit third-party cookies. Cookies Having Independent Partitioned State (CHIPS) is a browser standard that isolates cookies per embedding site instead of blocking them outright, so each external site that embeds your Salesforce components maintains its own independent session. A new org preference applies CHIPS partitioning to the Lightning domain session ID so that cross-site embeds maintain valid sessions. Enable the preference in Session Settings to reduce session breakage for Lightning Out 2.0 and other Lightning-domain embeds.
- **[Embed External Web Apps in Salesforce with Micro-Frontends (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_enablement.htm&release=262.0.0&type=5)**  
    Embed existing React, Angular, Vue, or JavaScript web apps in Salesforce pages without rewriting them. Micro-Frontend (MFE) runs your web app in a secure, sandboxed iframe with built-in communication, and lets you deploy updates independently of Salesforce releases.
- **[Exchange Data Between Salesforce and Embedded MFE Widgets (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_data_exchange.htm&release=262.0.0&type=5)**  
    Give embedded widgets real-time access to record context and org data, and receive user-interaction events back, without custom integration code or managing authentication tokens.
- **[Apply Brand Theming to Embedded MFE Widgets (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_theming.htm&release=262.0.0&type=5)**  
    Keep embedded widgets visually consistent with your brand. Propagate design tokens into sandboxed iframes using standard CSS custom properties without additional JavaScript wiring inside the widget.
- **[Auto-Resize Embedded MFE Widgets to Fit Content (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_auto_resize.htm&release=262.0.0&type=5)**  
    Embedded MFE widgets automatically resize their container to match content height. Dynamic forms, tables, and expandable sections render at their natural height without layout workarounds.
- **[Protect Unsaved Changes in Embedded MFE Widgets (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_dirty_state.htm&release=262.0.0&type=5)**  
    Prevent accidental data loss when users navigate away from a page with unsaved widget changes. The platform prompts users to confirm before discarding their work.
- **[Navigate MFE Widgets with Keyboard and Screen Readers (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_accessibility.htm&release=262.0.0&type=5)**  
    Embedded MFE widgets support keyboard navigation and screen readers using standard browser controls. Users tab into and through widget content without additional host-side development.
- **[Enforced Maximum Number of Actions in a Boxcar Request](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_actions_limit.htm&release=262.0.0&type=5)**  
    The maximum number of Aura actions allowed within a single boxcar (XHR) request is 250. This limit was first announced in Summer ’23, but was not actively enforced.
- **[Lightning Components Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus.htm&release=262.0.0&type=5)**  
    Check out new release updates for Lightning components.

#### See Also

- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/)
- [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)