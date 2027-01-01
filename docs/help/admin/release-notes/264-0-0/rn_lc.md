---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c83952b182e7fbe03905a0c8af3908f89a6abe2536462a6260d694fa710029f4
title: Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d71b73fe85d84ff5db6a03fc213c22aceec4b173413e5367be776897d9f2a6d
description: Complex template expressions are generally available. Also, Third-Party Web Components are generally available. Call the refresh() action for state managers to fetch data more easily. Upgrade to LWC API v68.0.
products:
  - Cross Cloud
release: "264"
---
# Lightning Components

Complex template expressions are generally available. Also, Third-Party Web Components are generally available. Call the refresh() action for state managers to fetch data more easily. Upgrade to LWC API v68.0.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Looking for [new and changed Lightning web components, Aura components, and Aura component interfaces](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_nc.htm&release=264.0.0&type=5 "Build UI easily with these new and changed resources.")? See the lists of new and changed items at the end of the Platform section.

- **[Get the Latest LWC Changes with LWC API Version 68.0](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_versioning.htm&release=264.0.0&type=5)**  
    Update the API version for your components to use new features and improvements. Versioning your Lightning web components ensures that your existing components aren’t affected when Salesforce ships new features, bug fixes, and performance improvements that change existing behavior. Versioning also helps Salesforce deprecate legacy features.
- **[Use Programmatic Anchor Clicks for Same-Origin URLs - Disabled](https://help.salesforce.com/s/articleView?id=release-notes.rn_lws_prog_click.htm&release=264.0.0&type=5)**  
    When Lightning Web Security (LWS) is enabled, opening the same-origin Salesforce URLs in a new tab via `window.open(url)`, or with `window.open(URL, '_blank')` throws a `LockerSecurityError`. Replace these calls with a detached programmatic anchor click to safely handle same-origin navigation and downloads.
- **[Control Navigation Items in Lightning Console Apps](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_console_navigation_item.htm&release=264.0.0&type=5)**  
    The `lightning/platformNavigationItemApi` module provides methods to manage navigation items in the item menu of a Lightning console app.
- **[Use Third-Party Web Components in LWC (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_custom_element_mode.htm&release=264.0.0&type=5)**  
    You can integrate third-party web components into your Lightning Web Components (LWC) apps without rewriting them. To render them as native web components in LWC templates, use lwc:external. This feature is now generally available, with no changes since the last beta release.
- **[AI Tags for LWCs and Aura Components Are No Longer Supported](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_ai_tags_unsupported.htm&release=264.0.0&type=5)**  
    Starting in Winter '27, the platform throws an error if you add an `<ai>` tag to Lightning web component configuration files or the equivalent `<design:ai>` tag to Aura component design bundles. Components that included these tags before the Winter '27 release continue to work as expected. Previously, you could implement these tags to add AI descriptions for custom components.
- **[Refresh State Manager Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_state_manager_refresh.htm&release=264.0.0&type=5)**  
    Call the refresh() action on a built-in state manager to fetch the latest data from the server. Use refresh() to update state managers that expose list- or query-shaped data, such as related list records, without reconfiguring the state manager or reloading the page.
- **[Accelerate Lightning Development with LWC Skills](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_skills.htm&release=264.0.0&type=5)**  
    Agentforce Vibes now includes skills that provide guidance across the entire LWC lifecycle, covering accessibility, data, design, development, documentation, migration, testing, security, and quality review. Each skill is automatically applied when your task matches, so you can generate LWC code quickly based on the latest best practices.
- **[Salesforce Microfrontend (UI Embedding)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding.htm&release=264.0.0&type=5)**  
    With Salesforce Microfrontend (UI Embedding), embed your existing web apps directly in a Salesforce page and exchange data, styling, and events over a secure channel.
- **[Lightning Components Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus.htm&release=264.0.0&type=5)**  
    Check out new release updates for Lightning components.

#### See Also

- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/)
- [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)