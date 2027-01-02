---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8b8309b0fcef10babb986d96069346f7219fbdfc69a952aa05d572a0e4ef3d1
title: Lightning Component Library
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-component-library.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-component-library.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 734ada612e94b04286a569def652302cf6a31ef9d1acb79ff9633f2f181eef82
products:
  - Salesforce Platform
---
# Lightning Component Library

The Lightning Component Library includes component reference information and tools for Lightning Web Security and Lightning Locker.

You can find the Component Library in two places: a public site and an authenticated one that’s linked to your Salesforce org. In the authenticated site, the Component Reference section of the Component Library has some additional features.

- Public Component Library

  - : View the [public Component Library](https://developer.salesforce.com/docs/component-library) without logging in to Salesforce. For more information about this documentation, see [Component Reference](#component-reference).

- Component Library for your org

  - : View this site by logging in to your Salesforce org and navigating to `https://<myDomainName>.lightning.force.com/docs/component-library`. Alternatively, click **Link to your org** at the top right on the public site.

    The authenticated site has more features for the Component Reference.

    - View Lightning components that are unique to your org.
    - View Lightning components that are installed in a managed package. You can filter to view components owned by your org or installed in packages.

The Component Library presents these tabs.

- Component Reference
- LWC Developer Guide
- LWS Console
- LWS Distortion Viewer
- Locker Console
- Locker API Viewer

**tip:** The LWS and Locker tools are also available in the Tools section of the [LWC Developer Center](https://developer.salesforce.com/developer-centers/lightning-web-components) and [DX Developer Center](https://developer.salesforce.com/developer-centers/developer-experience).

## Component Reference

The Component Reference contains usage information for base components.

- The legacy Component Reference is available as part of the [Component Library](https://developer.salesforce.com/docs/component-library), which is no longer updated and will no longer be published in Spring ’26.
- The new Lightning Component Reference is at https://developer.salesforce.com/docs/platform/lightning-component-reference.

For information about the differences between the new and legacy Component Reference, see [_Lightning Component Reference_: What's New?](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/base-components-reference.html).

## Known Limitations for the Legacy Component Reference

Here are some known issues with the [legacy Component Reference](https://developer.salesforce.com/docs/component-library/overview/components).

- Non-lightning namespace differences in the public vs authenticated Component Reference

  - : In the public site, the Component Reference for non-lightning namespaces can contain outdated content. For non-lightning components, such as `wave:waveDashboard` or `force:createRecord`, verify the specification and documentation in `https://<myDomainName>.lightning.force.com/docs/component-library`.

- Documentation for Lightning web components developed in your org isn’t supported

  - : The Component Reference doesn’t display documentation for your custom Lightning web components

- Specification panel missing content

  - : Modules don’t display descriptions or methods on the Specification page. The descriptions and methods are on the Documentation page. Modules include:

    - `lightning/empApi`
    - `lightning/flowSupport`
    - `lightning/messageService`
    - `lightning/navigation`

    Some attributes that have default values don’t display a value in the Default column. See the Description column for default values.

    Custom events aren’t displayed in Specification pages. See the component’s Documentation page for this information.

- Versioning and localization aren’t supported

  - : The Component Reference doesn’t provide a Version or Language selector like other Salesforce developer documentation. It displays documentation that corresponds to the current release only, and the content is available only in English.

## Legacy Component Reference Examples

The Examples tab shows base component sample code that renders in a runtime environment on the page.

To experiment with a Lightning web component example, modify the code and click **Run**. Aura component examples aren’t editable but do render and you can interact with them.

The runtime environments don’t use the latest versions of the base components due to technical limitations. For this reason, component changes such as new documented attributes in recent releases aren’t reflected in the examples and don’t work if you add them to the examples. The [new Component Reference site examples](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide) use the latest base components.

The runtime environments also don’t keep up with SLDS releases. The Web Content Accessibility Guidelines (WCAG) color updates that we announced in the [See Improved Color Contrast in UI Elements](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_color_contrast.htm&release=246&type=5) Winter ’24 release note aren’t reflected in the examples. However, the base components that you use in your custom components and run in your Salesforce org do include the latest features of the base components and SLDS.

## Lightning Web Security Console and LWS Distortion Viewer Tools

Lightning Web Security (LWS) Console and LWS Distortion Viewer help you develop secure JavaScript code that runs with Lightning Web Security.

For more information about using these tools, see [Evaluate JavaScript in Lightning Web Security Console](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-tools-console.html) and [Look Up Distortion Details in Lightning Web Security Distortion Viewer](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-tools-distortion-viewer.html).

For more about Lightning Web Security and how it compares to Lightning Locker, see [Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html).

## Locker Console and Locker API Viewer Tools

The Locker Console and Locker API Viewer help you develop secure JavaScript code that is compatible and runs efficiently with Lightning Locker.

For more information about using these tools, see [Lightning Locker Tools](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/security_tools.htm) in the _Lightning Aura Components Developer Guide_.

For more about Lightning Locker and Lightning web components, see [Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html) in _Security for Lightning Components_.
