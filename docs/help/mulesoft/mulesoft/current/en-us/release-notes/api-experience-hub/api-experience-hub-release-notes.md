---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4be8f5eff62b343a412206bf9e7866de135ca65c9f16f0714a734e71e8dc536c
title: Anypoint API Experience Hub Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/api-experience-hub/api-experience-hub-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/api-experience-hub/api-experience-hub-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1c9c00815231870c04f41df4c09cd9daae3825864267ab82200bb1a3925703f2
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint API Experience Hub Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Starting October 2024, API Experience Hub enables testing managed package upgrades in
> sandbox environments before production.

The following table lists the release schedule for the API and UI, and the managed package. The API
and UI release contains service updates affecting Anypoint APIs or the UI. The managed package
includes updates to the components and data objects that interact with your Anypoint Platform
organization. The API and UI release for EU occurs a day before the US release. The managed package
is pushed to sandbox instances for testing for at least eight days before it’s pushed to production
environments. If a service release or upgrade fails, customers receive an alert and another release
or upgrade is manually pushed the next day.

The latest version of the API Experience Hub managed package is used when API portals are created
during the new connection process.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Release</th><th>Version</th><th>Managed Package Sandbox Push-Upgrade</th><th>API/UI Production Services Release</th><th>Managed Package Production Push-Upgrade</th></tr></thead><tbody><tr><td><p>January 2026</p></td><td></td><td><p>No new version of the managed package</p></td><td><div><div><ul><li><p>EU: January 8, 2026</p></li><li><p>US: January 9, 2026</p></li></ul></div></div></td><td><p>No new version of the managed package</p></td></tr><tr><td></td><td><p>2.40.0</p></td><td><p>January 27, 2026</p></td><td><p>No update</p></td><td><p>January 31, 2026</p></td></tr><tr><td><p>May 2026</p></td><td><p>2.46.0</p></td><td><p>May 8, 2026</p></td><td><p>No update</p></td><td><p>May 11, 2026</p></td></tr><tr><td></td><td><p>2.48.0</p></td><td><p>May 21, 2026</p></td><td><div><div><ul><li><p>CA: May 18, 2026</p></li><li><p>EU: May 19, 2026</p></li><li><p>JP: May 19, 2026</p></li><li><p>US: May 20, 2026</p></li></ul></div></div></td><td><p>May 26, 2026</p></td></tr><tr><td><p>June 2026</p></td><td><p>2.50.0</p></td><td><p>June 19, 2026</p></td><td><div><div><ul><li><p>CA: June 16, 2026</p></li><li><p>JP: June 17, 2026</p></li><li><p>EU: June 17, 2026</p></li><li><p>US: June 18, 2026</p></li></ul></div></div></td><td><p>June 26, 2026</p></td></tr><tr><td><p>October 2026</p></td><td><p>2.54.0.1</p></td><td><p>October 6, 2026</p></td><td><div><div><ul><li><p>CA: October 1, 2026</p></li><li><p>JP: October 2, 2026</p></li><li><p>EU: October 2, 2026</p></li><li><p>US: October 3, 2026</p></li></ul></div></div></td><td><p>October 10, 2026</p></td></tr></tbody></table>

## October 2026

### What’s New

- OpenAPI Specification (OAS) 3.1 specifications are now supported. You can publish OAS 3.1 API
  specifications to your portal and view the specification documentation in the API Console.

- You can now create a link to a page other than the main catalog with a category filter already
  applied. When you change the filters on that page, you see all the services and filter options
  available to you.

  For more information, see [Searching for Services](https://docs.mulesoft.com/api-experience-hub/searching-for-apis).

- When an error occurs in an interaction with Salesforce, the portal displays a clear message, a
  suggested next step, and a reference ID that you can share with support.

- This release includes the following accessibility improvements:

  - The confirmation dialog for removing a service from the portal uses a red **Delete** button and
    no longer shows a warning icon.

  - A confirmation message appears after you delete an item.

  - Loading spinners appear when you click **Apply** or **Save**.

  - Loading animations for pages and tabs are smoother.

  - **Learn more** links are underlined, and the breadcrumb bar has a refreshed icon.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Member list</strong> no longer fails to load when the portal has more than 100 members. The list now supports up to 500 members.</p></td><td><p>W-23526766</p></td></tr><tr><td><p>The portal now shows managed API instances of a service from all business groups, such as a parent organization. Previously, it showed only the instances in the same business group as the published service.</p></td><td><p>W-23649716</p></td></tr><tr><td><p>The Anypoint_AEH connected app is now created with <strong>Require Secret for Web Server Flow</strong> and <strong>Require Secret for Refresh Token Flow</strong> enabled.</p></td><td><p>W-23396930</p></td></tr></tbody></table>

## June 2026

### What’s New

- The **My Applications** page and **Application Details** page now show the **Last updated** date
  and time when the application credentials were last modified, in your local timezone.

  For more information, see [My Applications](https://docs.mulesoft.com/api-experience-hub/my-applications).

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>The API Console mocking feature no longer fails with a 401 error on Hyperforce CA/JP environments.</p></td><td><p>W-22840808</p></td></tr><tr><td><p>Code blocks in the Asset Documentation Viewer now render in a monospace font on all platforms.</p></td><td><p>W-21653904</p></td></tr><tr><td><p>When editing a client application, OAuth 2.0 grant type changes now save correctly.</p></td><td><p>W-21228682</p></td></tr></tbody></table>

## May 2026

### What’s New

- Apollo support is now available for GraphQL services in the managed package. This enhancement
  improves GraphQL API integration and compatibility for portal users leveraging Apollo-based
  clients.

- Portal administrators can now customize labels for newly introduced asset types, including agentic
  assets such as MCPs, agents, and LLMs, through the portal builder.

- You can now publish agents, LLMs, MCP servers, GraphQL, and gRPC services to your portal alongside
  existing API types. The **Catalog management** page (formerly **API management**) and the **APIs**
  page surface all supported service types in a unified catalog.

  For more information, see:

  - [Catalog Management](https://docs.mulesoft.com/api-experience-hub/managing-apis)

  - [Viewing Service Details](https://docs.mulesoft.com/api-experience-hub/viewing-api-details)

  - [Discovering Services](https://docs.mulesoft.com/api-experience-hub/discovering-apis)

- All portals now scale to 7,000 assets by default. Opting in is no longer required.

  For more information, see [Limitations](https://docs.mulesoft.com/api-experience-hub/limitations).

- For portals configured before LLM support was available, Administrators can now add a page
  variation to show the **API Console** on the **Service Details** page for LLM services.

  For more information, see
  [Add Page Variation to Show the API Console for LLMs](https://docs.mulesoft.com/api-experience-hub/common-builder-customizations#add-page-variation-to-show-the-api-console-for-llms).

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>The request panel now works correctly when proxy mocking is enabled.</p></td><td><p>W-22282240</p></td></tr><tr><td><p>Consumer asset search requests now correctly route through ProjectView for organizations with ProjectView enabled.</p></td><td><p>W-22247758</p></td></tr><tr><td><p>The Summary page method badges now display at the correct size with proper styling.</p></td><td><p>W-22300166</p></td></tr><tr><td><p>Summary page links now function correctly when Lightning Web Security (LWS) is disabled.</p></td><td><p>W-22300570</p></td></tr><tr><td><p>The endpoint documentation page no longer shows bottom navigation links.</p></td><td><p>W-22300139</p></td></tr><tr><td><p>The <strong>Request Access</strong> button no longer returns a 401 Unauthorized error when tiered access (scalability) is enabled for an API instance.</p></td><td><p>W-20998827</p></td></tr></tbody></table>

## January 2026

### What’s New

- When configuring Single Sign-On (SSO) for your portal, you can now enable multi-valued SAML
  attributes to send multiple groups in the groups claim. Sending groups as a comma-separated list
  is no longer required.

  For more information, see
  [Create and Configure an Application for Okta SAML and Microsoft Entra ID SAML](https://docs.mulesoft.com/api-experience-hub/configuring-sso#step-1-enable-sso-for-your-portal).

- The maximum limit of user groups is now increased from 20 to 100.

  For more information, see [Limitations](https://docs.mulesoft.com/api-experience-hub/limitations).

## November 2025

### What’s New

- Administrators can now enable portal scalability to increase API capacity to 7,000.

  Portals previously opted in and all new portals scale to 7,000 APIs.

  For more information, see
  [Opt In to Increase the Number of APIs In the Portal](https://docs.mulesoft.com/api-experience-hub/managing-apis#opt-in-to-increase-the-number-of-apis-in-the-portal).

- API management now optimizes scrolling to support 7,000 APIs.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, Boolean query parameters set to <code>false</code> now appear correctly in API request URLs instead of being omitted.</p></td><td><p>W-19881903</p></td></tr></tbody></table>

## June 2025

### What’s New

- Admins can now enable Salesforce users to access a portal.

  For more information, see:

  - [Enabling Portal Access to Salesforce Users](https://docs.mulesoft.com/api-experience-hub/enabling-salesforce-users-to-access-a-portal)

  - [Existing User Request Access Lightning component](https://docs.mulesoft.com/api-experience-hub/api-experience-hub-lightning-components#existing-user-request-access)

  - [Requesting Access to a Portal for Salesforce Users](https://docs.mulesoft.com/api-experience-hub/requesting-access-to-a-portal)

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, the Python requests examples from RAML files now display correctly.</p></td><td><p>W-1853152</p></td></tr><tr><td><p>The create connections endpoint is upgraded to make the connection more secure.</p></td><td><p>W-18717718</p></td></tr></tbody></table>

## May 2025

### What’s New

- This product is now available on Hyperforce.

  Anypoint Platform instances on the Hyperforce infrastructure are:

  - [Canada Cloud](https://ca1.platform.mulesoft.com)

  - [Japan Cloud](https://jp1.platform.mulesoft.com)

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, specs with multipart requests now work as expected.</p></td><td><p>W-18328020</p></td></tr><tr><td><p>An issue with loading assets in the API carousel component is now resolved.</p></td><td><p>W-18380623</p></td></tr></tbody></table>

## April 2025

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, the multipart payload components now work as expected.</p></td><td><p>W-17986234 and W-17936498</p></td></tr><tr><td><p>The search component is now updated to prevent search failures.</p></td><td><p>W-18015093 and W-18088742</p></td></tr><tr><td><p>The UI in Anypoint Platform is now updated to prevent potential disruptions.</p></td><td><p>W-18121291</p></td></tr><tr><td><p>The search results are now sorted by relevance to the search term.</p></td><td><p>W-17898526</p></td></tr><tr><td><p>Tool tips now show as expected when scrolling.</p></td><td><p>W-17898560</p></td></tr></tbody></table>

## March 2025

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, the multipart form data is now working as expected when Lightning Web Security (LWS) is enabled in the Salesforce organization.</p></td><td><p>W-17349235</p></td></tr><tr><td><p>In the API Console, copying a response to the clipboard is now working as expected when LWS is enabled in the Salesforce organization.</p></td><td><p>W-17369541</p></td></tr><tr><td><p>In the API Console, the API specs for some endpoints now show as expected.</p></td><td><p>W-17351714</p></td></tr><tr><td><p>In the API Console, examples of <code>anyOf</code> types in OAS specifications now show as expected.</p></td><td><p>W-17413312</p></td></tr><tr><td><p>In the API Console, API type documentation now shows inherited properties when LWS is enabled in the Salesforce organization.</p></td><td><p>W-17883236</p></td></tr></tbody></table>

## February 2025

### What’s New

- Administrators can now enable portal scalability to increase the maximum number of APIs available
  in the portal to 1,000.

  For API portals created before this release, administrators must opt in. New portals automatically
  scale to 1,000 APIs.

  For more information, see
  [Opt In to Increase the Number of APIs In the Portal](https://docs.mulesoft.com/api-experience-hub/managing-apis#opt-in-to-increase-the-number-of-apis-in-the-portal).

- You can now refine search results by filtering APIs by tags and categories.

  For more information, see:

  - [Catalog Management](https://docs.mulesoft.com/api-experience-hub/managing-apis)

  - [Searching for Services](https://docs.mulesoft.com/api-experience-hub/searching-for-apis)

  - [Asset Catalog](https://docs.mulesoft.com/api-experience-hub/api-experience-hub-lightning-components#assets-catalog)

## January 2025

### What’s New

- The documentation now includes instructions for configuring Single Sign-On (SSO) using Microsoft
  Entra ID for Security Assertion Markup Language (SAML).

  For more information, see
  [Enable SSO for Your Portal](https://docs.mulesoft.com/api-experience-hub/configuring-sso#step-1-enable-sso-for-your-portal.adoc).

## October 2024

### What’s New

- You can now create and manage groups of users who can see specific APIs in your portal.

  For more information, see
  [Manage User Groups](https://docs.mulesoft.com/api-experience-hub/managing-users#manage-user-groups).

- A new rate-limiting service now protects against potential distributed denial-of-service (DDoS)
  attacks.

- API Console is now updated to 0.3.2.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>The Builder can now access the current asset library of uploaded images.</p></td><td><p>W-13514487</p></td></tr><tr><td><p>When Lightning Web Security (LWS) is disabled, the codemirror bundle now loads as expected.</p></td><td><p>W-16723030</p></td></tr><tr><td><p>In the API Console, code examples now update when navigating between endpoints.</p></td><td><p>W-16723085</p></td></tr></tbody></table>

For additional known issue information about this product, see
[Known Issues](https://help.salesforce.com/s/issues).

## August 2024

### What’s New

- You can now assign a user the API Experience Hub Users Approver granular permission to approve or
  reject pending registration requests and enable or disable member users only.

  For more information, see:

  - [Granular Permissions and Permission Sets](https://docs.mulesoft.com/api-experience-hub/user-roles-permissions-and-profiles#granular-permissions-and-permission-sets)

  - [Assign the API Experience Hub Users Approver Permission](https://docs.mulesoft.com/api-experience-hub/assigning-permissions#assign-api-experience-hub-users-approver-permission)

- This release contains accessibility improvements, including alternative text for images, more
  contrast for components, images, and text, and visible and persistent labels.

- API Console is now updated to 0.3.1.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>The API Console no longer loops when the Lightning Web Security component is disabled.</p></td><td><p>W-16251757</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder can’t access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><div><div><p>In the API Console, the following known issues occur using authentication credentials:</p></div><div><ul><li><p>Using OAuth 2.0 without secure settings shows an error.</p></li><li><p>The <strong>Passthrough</strong> and <strong>Custom</strong> fields don’t clear when data is removed.</p></li><li><p>The endcode in the URL isn’t working as expected when using query parameters with spaces.</p></li><li><p>For OAuth 2.0, credentials aren’t cleared after changing an endpoint.</p></li></ul></div></div></td><td></td><td><p>W-15184114</p></td></tr></tbody></table>

## July 2024

### What’s New

- You can now manage separate deployment environments for your API portal. You can connect to
  multiple Salesforce sandbox organizations and switch between them. Manage Salesforce organizations
  from the **Manage your API portal** page by selecting sandbox environments that are available in
  the current Salesforce connection.

  For more information, see
  [Working With Sandboxes](https://docs.mulesoft.com/api-experience-hub/working-with-sandboxes)

- You can now view AsyncAPI 2.6 specifications to discover and reuse within your organization.

  To learn about the AsyncAPI journey, see
  [AsyncAPI Support to Implement Event-Driven Architecture](https://docs.mulesoft.com/release-notes/platform/event-driven-api).

- This product has a refreshed UI.

  This new UI brings the product visually closer to the
  [new visual style of Salesforce](https://www.salesforce.com/blog/salesforce-cosmos-slds-2/) and
  enhances consistency, accessibility, and the user experience.

  Changes include a refreshed navigation, icons, and colors.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, examples display correctly when expanded in the <strong>Documentation</strong> panel.</p></td><td><p>W-14559605</p></td></tr><tr><td><p>In the API Console, the <strong>annotationTests</strong> label is no longer missing in the <strong>Documentation</strong> panel.</p></td><td><p>W-14560535</p></td></tr><tr><td><p>The color of the API Catalog description now displays correctly.</p></td><td><p>W-13570863</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder can’t access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><div><div><p>In the API Console, the following known issues occur using authentication credentials:</p></div><div><ul><li><p>Using OAuth 2.0 without secure settings shows an error.</p></li><li><p>The <strong>Passthrough</strong> and <strong>Custom</strong> fields don’t clear when data is removed.</p></li><li><p>The endcode in the URL isn’t working as expected when using query parameters with spaces.</p></li><li><p>For OAuth 2.0, credentials aren’t cleared after changing an endpoint.</p></li></ul></div></div></td><td></td><td><p>W-15184114</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder can’t access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><div><div><p>In the API Console, the following known issues occur using authentication credentials:</p></div><div><ul><li><p>Using OAuth 2.0 without secure settings shows an error.</p></li><li><p>The <strong>Passthrough</strong> and <strong>Custom</strong> fields don’t clear when data is removed.</p></li><li><p>The endcode in the URL isn’t working as expected when using query parameters with spaces.</p></li><li><p>For OAuth 2.0, credentials aren’t cleared after changing an endpoint.</p></li></ul></div></div></td><td></td><td><p>W-15184114</p></td></tr></tbody></table>

## June 2024

### What’s New

- You can now add Chatter Feed tracking to engage with your portal community.

  For more information, see:

  - [Configuring Chatter Feed Tracking](https://docs.mulesoft.com/api-experience-hub/configuring-chatter-feed)

  - [Configure Feed Component](https://docs.mulesoft.com/api-experience-hub/common-builder-customizations#configure-feed-component)

  - [Configure Feed Publisher Component](https://docs.mulesoft.com/api-experience-hub/common-builder-customizations#configure-feed-publisher-component)

- You can now add Google Analytics to gain valuable insights into how consumers are using your APIs
  and portal.

  For more information, see
  [Configuring User Analytics](https://docs.mulesoft.com/api-experience-hub/configuring-user-analytics)

- The API Console now has expand and collapse buttons on the **Try It** and navigation panel.

- The registration handler used in configuring single sign-on now includes default values for SAML
  attributes and OpenID Connect default claims for most common identity providers in
  `AttributeExtractor` for the following fields:

  - First Name

  - Last Name

  - Email

  - Username

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The search results no longer return duplicate APIs.</p></div></div></td><td><div><div><p>W-15665689</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder can’t access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><div><div><p>In the API Console, the following known issues occur using authentication credentials:</p></div><div><ul><li><p>Using OAuth 2.0 without secure settings shows an error.</p></li><li><p>The <strong>Passthrough</strong> and <strong>Custom</strong> fields don’t clear when data is removed.</p></li><li><p>The endcode in the URL isn’t working as expected when using query parameters with spaces.</p></li><li><p>For OAuth 2.0, credentials aren’t cleared after changing an endpoint.</p></li></ul></div></div></td><td></td><td><p>W-15184114</p></td></tr></tbody></table>

## May 2024

### What’s New

- The maximum number of APIs in a portal is increased to 350.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><div><div><p>In the API Console, the following known issues occur using authentication credentials:</p></div><div><ul><li><p>Using OAuth 2.0 without secure settings shows an error.</p></li><li><p>The <strong>Passthrough</strong> and <strong>Custom</strong> fields do not clear when data is removed.</p></li><li><p>The endcode in the URL is not working as expected when using query parameters with spaces.</p></li><li><p>For OAuth 2.0, credentials are not cleared after changing an endpoint.</p></li></ul></div></div></td><td></td><td><p>W-15184114</p></td></tr></tbody></table>

## April 2024

### What’s New

- You can now test APIs using authorization credentials in the API console.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><div><div><p>In the API Console, the following known issues occur using authentication credentials:</p></div><div><ul><li><p>Using OAuth 2.0 without secure settings shows an error.</p></li><li><p>The <strong>Passthrough</strong> and <strong>Custom</strong> fields do not clear when data is removed.</p></li><li><p>The endcode in the URL is not working as expected when using query parameters with spaces.</p></li><li><p>For OAuth 2.0, credentials are not cleared after changing an endpoint</p></li></ul></div></div></td><td></td><td><p>W-15184114</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The registration handler no longer causes errors for single sign-on.</p></div></div></td><td><div><div><p>W-15203518</p></div></div></td></tr><tr><td><div><div><p>An error no longer occurs when loading the asset documentation.</p></div></div></td><td><div><div><p>W-15007406</p></div></div></td></tr><tr><td><div><div><p>The process of removing an API from the portal when the API does not exist in Exchange no longer fails.</p></div></div></td><td><div><div><p>W-15108878</p></div></div></td></tr><tr><td><div><div><p>The redirection of the self-registration component is now working as expected.</p></div></div></td><td><div><div><p>W-15244602</p></div></div></td></tr></tbody></table>

## March 2024

### What’s New

- A Salesforce user with the System Administrator profile can now create an AEH\_Anypoint permission
  set to configure only the minimum required permissions for the user who connects to Salesforce to
  link the Salesforce organization and Anypoint Platform organization. For more information, see
  [Assigning Permissions](https://docs.mulesoft.com/api-experience-hub/assigning-permissions)

- The Experience Builder now has customizable properties for the following API Experience Hub
  Lightning components:

  - Asset Detail Header

    You can select properties to show the **Request access** button and lifecycle state in the **API
    Detail** page.

  - API Console

    You can now select the property to show the endpoints expanded.

    For more information, see
    [API Experience Hub Lightning Components](https://docs.mulesoft.com/api-experience-hub/api-experience-hub-lightning-components).

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Request access now works as expected when the <strong>Client Credentials</strong> grant type is selected and the redirect URI is empty.</p></div></div></td><td><div><div><p>W-15007911</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the filter text no longer overlaps in the <strong>Any type</strong> field.</p></div></div></td><td><div><div><p>W-13803914</p></div></div></td></tr><tr><td><div><div><p>When editing an SLA contract tier, the current SLA tier no longer displays as an option.</p></div></div></td><td><div><div><p>W-13803915</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the response details view now works as expected.</p></div></div></td><td><div><div><p>W-14556777</p></div></div></td></tr></tbody></table>

## January 2024

### What’s New

- The Experience Builder now has customizable properties for the following API Experience Hub
  Lightning components:

  - API Carousel

    The title, subtitle, and the number of cards displayed in the API Carousel can now be changed.

  - Asset Detail Header

    You can select which properties to show in the API Details page.

    For more information, see
    [API Experience Hub Lightning Components](https://docs.mulesoft.com/api-experience-hub/api-experience-hub-lightning-components).

- The **Application details** page now shows the instance URL of an API. For more information, see
  [My Applications](https://docs.mulesoft.com/api-experience-hub/my-applications).

- The **API details** page now shows the tags and categories of an API. For more information, see
  [Viewing Service Details](https://docs.mulesoft.com/api-experience-hub/viewing-api-details).

- The API Console now enables you to test an API using an instance URL. For more information, see
  [Testing APIs Using an API Instance](https://docs.mulesoft.com/api-experience-hub/testing-apis-using-an-api-instance).

- Guest users are now prompted to log in or register when they request access to an API.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Got it</strong> and <strong>Dismiss</strong> buttons are now working properly.</p></div></div></td><td><div><div><p>W-14610136</p></div></div></td></tr><tr><td><div><div><p>The diagnostic tooling UI is now improved.</p></div></div></td><td><div><div><p>W-14610428</p></div></div></td></tr><tr><td><div><div><p>The revoked status is now showing for API instances in the <strong>Application details</strong> page and the <strong>API details</strong> page.</p></div></div></td><td><div><div><p>W-14580099</p></div></div></td></tr><tr><td><div><div><p>The search component for the API Catalog, search box, and applications now shows a message when more than 100 characters are entered.</p></div></div></td><td><div><div><p>W-13803905</p></div></div></td></tr><tr><td><div><div><p>The API Console has updated UI styling.</p></div></div></td><td><div><div><p>W-14782945</p></div></div></td></tr><tr><td><div><div><p>The API Console now displays the same order of payload examples as other Anypoint Platform products.</p></div></div></td><td><div><div><p>W-14651333</p></div></div></td></tr><tr><td><div><div><p>In the API Console, aborting a request is now working properly.</p></div></div></td><td><div><div><p>W-1450620</p></div></div></td></tr></tbody></table>

## December 2023

### What’s New

- Administrators and security teams can now implement an external identity provider (IdP) as a login
  option for an API Experience Hub portal. Single sign-on (SSO) authentication provides a seamless
  login experience for your customers with your organization’s unique branding. For more
  information, see [Managing Users](https://docs.mulesoft.com/api-experience-hub/managing-users) and
  [Enabling Single Sign-On for Your Portal](https://docs.mulesoft.com/api-experience-hub/enabling-sso-for-your-portal).

- The **Manage your API portal** page now displays a banner when any detected issues occur during a
  diagnostic check. These checks help administrators identify error states and troubleshoot issues.
  For more information, see [Managing Your Portal](https://docs.mulesoft.com/api-experience-hub/managing-your-portal)

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In the API Console, the asset version now has a scroll bar.</p></div></div></td><td><div><div><p>W-14486849</p></div></div></td></tr><tr><td><div><div><p>In the request panel, editing the request now functions properly.</p></div></div></td><td><div><div><p>W-14388490</p></div></div></td></tr><tr><td><div><div><p>The API Experience Hub UI no longer loops infinitely when a Salesforce token is invalid.</p></div></div></td><td><div><div><p>W-13601286</p></div></div></td></tr><tr><td><div><div><p>When an existing user tries to self-register, a message displays that the user already exists.</p></div></div></td><td><div><div><p>W-14320962</p></div></div></td></tr><tr><td><div><div><p>API instance URLs now display in the application details page.</p></div></div></td><td><div><div><p>W-14226773</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the request tab now displays a message when an endpoint has no information defined in the request.</p></div></div></td><td><div><div><p>W-13813441</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the response and request tab is now updated when navigating between endpoints.</p></div></div></td><td><div><div><p>W-13813442</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the documentation and request panels now collapse when navigating between endpoints.</p></div></div></td><td><div><div><p>W-13813444</p></div></div></td></tr><tr><td><div><div><p>In the API Console, AsyncAPIs now display the security section as expected.</p></div></div></td><td><div><div><p>W-14147883</p></div></div></td></tr><tr><td><div><div><p>In the API Console, an error no longer occurs when accessing the API Console through the Builder.</p></div></div></td><td><div><div><p>W-14266801</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the URI parameters now display as expected.</p></div></div></td><td><div><div><p>W-14391257</p></div></div></td></tr></tbody></table>

## October 2023

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Fixed Issues</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Request Access modal is now working as expected.</p></div></div></td><td><div><div><p>W-14321558</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the documentation is now showing.</p></div></div></td><td><div><div><p>W-14226433</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the request for <code>application/x-www-form-rlencoded</code> type no longer fails.</p></div></div></td><td><div><div><p>W-14040586</p></div></div></td></tr><tr><td><div><div><p>In the API Console, disabling a query parameter now removes the parameter from the URL.</p></div></div></td><td><div><div><p>W-13813435</p></div></div></td></tr><tr><td><div><div><p>In the API Console, filtering the resource by <code>displayName</code> is now working properly.</p></div></div></td><td><div><div><p>W-13719806</p></div></div></td></tr></tbody></table>

## September 2023

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, errors occur when interacting with the Navigation page.</p></td><td></td><td><p>W-13661525</p></td></tr><tr><td><p>In the API Console, the endpoints are not sorting in the same order in the Navigation and Summary pages.</p></td><td></td><td><p>W-13661668</p></td></tr><tr><td><p>In the API Console, the Response details option is not functioning.</p></td><td></td><td><p>W-13674034</p></td></tr><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><p>The API Console is not rendering APIs properly.</p></td><td></td><td><p>W-13565177, W-13570941, W-13570959 and W-13570967</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In Firefox and Safari, the asset cards no longer show NaN in the last updated field.</p></div></div></td><td><div><div><p>W-13803899</p></div></div></td></tr><tr><td><div><div><p>Validations are now triggered in the request access inputs.</p></div></div></td><td><div><div><p>W-13803904</p></div></div></td></tr><tr><td><div><div><p>In the API Console, an error was fixed that occurred in Salesforce 246.</p></div></div></td><td><div><div><p>W-14112563</p></div></div></td></tr><tr><td><div><div><p>An unexpected error no longer shows when interacting with the API Console.</p></div></div></td><td><div><div><p>W-13994257</p></div></div></td></tr><tr><td><div><div><p>In the API Console, you can now modify the <code>content-type</code> value that is sent in a request.</p></div></div></td><td><div><div><p>W-13949057</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the example for the <code>enum</code> property is no longer missing.</p></div></div></td><td><div><div><p>W-13813445</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the content type is no longer missing in the <strong>Headers</strong> sections.</p></div></div></td><td><div><div><p>W-13994271</p></div></div></td></tr></tbody></table>

## August 2023

### What’s New

- The API Details page now shows the count of instances and a link to the **Instances** screen where
  you can view the name and URL, and copy the URL if available.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the API Console, errors occur when interacting with the <strong>Navigation</strong> page.</p></td><td></td><td><p>W-13661525</p></td></tr><tr><td><p>In the API Console, the endpoints are not sorting in the same order in the <strong>Navigation</strong> and <strong>Summary</strong> pages.</p></td><td></td><td><p>W-13661668</p></td></tr><tr><td><p>In the API Console, the response details option is not functioning.</p></td><td></td><td><p>W-13674034</p></td></tr><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions to add the asset library.</p></td><td><p>W-13514487</p></td></tr><tr><td><p>The API Console is not rendering APIs properly.</p></td><td></td><td><p>W-13565177, W-13570941, W-13570959 and W-13570967</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The portal no longer returns search results when no assets are published.</p></div></div></td><td><div><div><p>W-13639213</p></div></div></td></tr><tr><td><div><div><p>The connection no longer fails with an unexpected error when there is no Salesforce session.</p></div></div></td><td><div><div><p>W-13676586</p></div></div></td></tr><tr><td><div><div><p>The installation package no longer fails with an unexpected error when the Salesforce organization does not support the second generation packages.</p></div></div></td><td><div><div><p>W-13791676</p></div></div></td></tr><tr><td><div><div><p>The contract list no longer fails when there is a contract for an unaccessible API.</p></div></div></td><td><div><div><p>W-13798361</p></div></div></td></tr><tr><td><div><div><p>The application list no longer shows an error when searching for a term with more than 300 characters.</p></div></div></td><td><div><div><p>W-13803906</p></div></div></td></tr><tr><td><div><div><p>A collapse and expand icon now displays for long API names on the API details page.</p></div><div><p>The <strong>Delete</strong> and <strong>Edit</strong> buttons now display properly when application names are long.</p></div></div></td><td><div><div><p>W-13803907</p></div></div></td></tr><tr><td><div><div><p>The API Catalog no longer reloads when entering text in the search box.</p></div></div></td><td><div><div><p>W-13803913</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the contact information now displays in the <strong>Summary</strong> panel.</p></div></div></td><td><div><div><p>W-13569134</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the section headers now span the width of the endpoint Documentation panel.</p></div></div></td><td><div><div><p>W-13121768</p></div></div></td></tr><tr><td><div><div><p>In the API Console, tables and links now have the correct styles in the <strong>Summary</strong> panel.</p></div></div></td><td><div><div><p>W-13525191</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the <strong>Documentation</strong> panel for the request example now displays properly.</p></div></div></td><td><div><div><p>W-13568832</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the <strong>Body</strong> section now shows for the multipart/form-data media-type.</p></div></div></td><td><div><div><p>W-13611254</p></div></div></td></tr><tr><td><div><div><p>In the API Console, endpoints are no longer showing an empty response.</p></div></div></td><td><div><div><p>W-13661016</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the response type now has the correct styles applied.</p></div></div></td><td><div><div><p>W-13674045</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the <strong>Copy</strong> button now displays only in raw view.</p></div></div></td><td><div><div><p>W-13674015</p></div></div></td></tr><tr><td><div><div><p>In the API Console, headers no longer appear as required when they are not required.</p></div></div></td><td><div><div><p>W-13813437</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the <strong>Media type</strong> is no longer empty.</p></div></div></td><td><div><div><p>W-13813438</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the <strong>Copy</strong> button is no longer missing in the <strong>Body</strong> section.</p></div></div></td><td><div><div><p>W-13813446</p></div></div></td></tr><tr><td><div><div><p>In the API Console, several API components are updated to the latest version.</p></div></div></td><td><div><div><p>W-11470978</p></div></div></td></tr><tr><td><div><div><p>In the API Console, component documentation and migration guides are improved.</p></div></div></td><td><div><div><p>W-13661633</p></div></div></td></tr><tr><td><div><div><p>In the API Console, running the storybook no longer fails.</p></div></div></td><td><div><div><p>W-13739888</p></div></div></td></tr></tbody></table>

## July 2023

**July 22, 2023**

### Known Issues

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><p>Known Issue</p></td><td><p>Workaround</p></td><td><p>ID</p></td></tr><tr><td><p>In the API Console, the documentation does not show the contact information in the Summary page.</p></td><td></td><td><p>W-13569134</p></td></tr><tr><td><p>In the API Console, errors occur when interacting with the Navigation page.</p></td><td></td><td><p>W-13661525</p></td></tr><tr><td><p>In the API Console, the endpoints are not sorting in the same order in the Navigation and Summary pages.</p></td><td></td><td><p>W-13661668</p></td></tr><tr><td><p>In the API Console, the Response details option is not functioning.</p></td><td></td><td><p>W-13674034</p></td></tr><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions.</p></td><td><p>W-13514487</p></td></tr><tr><td><p>The API Console is not rendering APIs properly.</p></td><td></td><td><p>W-13565177, W-13569134, W-13570941, W-13570959 and W-13570967</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Validating an application name is improved.</p></div></div></td><td><div><div><p>W-13209583</p></div></div></td></tr><tr><td><div><div><p>Links to other pages in the asset documentation are now working.</p></div></div></td><td><div><div><p>W-13471725</p></div></div></td></tr><tr><td><div><div><p>When requesting access to an API, an error message now displays if you try to create a new application with more than 150 characters.</p></div></div></td><td><div><div><p>W-13569048</p></div></div></td></tr><tr><td><div><div><p>Switching between versions no longer fails when the previous version does not have a documentation page.</p></div></div></td><td><div><div><p>W-13665874</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the font of the Example label in the Payload section of the Documentation panel is the same size as the font of the request in the Try it panel.</p></div></div></td><td><div><div><p>W-13192142</p></div></div></td></tr><tr><td><div><div><p>The height of the API Console no longer resizes to accommodate the amount of content.</p></div></div></td><td><div><div><p>W-13119966</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the documentation is no longer missing the Responses information.</p></div></div></td><td><div><div><p>W-13120027</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the Documentation panel does not resize when interacting with it.</p></div></div></td><td><div><div><p>W-13120176</p></div></div></td></tr><tr><td><div><div><p>In the API Console, endpoints for API Specifications are now showing the same information as Exchange.</p></div></div></td><td><div><div><p>W-13122551</p></div></div></td></tr><tr><td><div><div><p>In the API Console, required fields cannot be deleted.</p></div></div></td><td><div><div><p>W-13503524</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the Query parameters no longer lose focus when you try to add a value.</p></div></div></td><td><div><div><p>W-13513145</p></div></div></td></tr><tr><td><div><div><p>In the API Console, headers that are added no longer lose values.</p></div></div></td><td><div><div><p>W-13527312</p></div></div></td></tr><tr><td><div><div><p>In the API Console, endpoints now nest properly when sharing a prefix with methods defined.</p></div></div></td><td><div><div><p>W-13570851</p></div></div></td></tr><tr><td><div><div><p>In the API Console, long endpoint paths in the navigation panel now display with ellipses. Hover to show the full path.</p></div></div></td><td><div><div><p>W-13570887</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the resource filter results no longer list values that are not resources.</p></div></div></td><td><div><div><p>W-13570903</p></div></div></td></tr><tr><td><div><div><p>In the API Console, the Query parameters field no longer overlaps the available space when values are long.</p></div></div></td><td><div><div><p>W-13570935</p></div></div></td></tr><tr><td><div><div><p>In the API Console, AsyncAPIs now shows the Channels section.</p></div></div></td><td><div><div><p>W-13570941</p></div></div></td></tr><tr><td><div><div><p>In the API Console, AsyncAPIs no longer show the Requests and Responses tabs in the Documentation panel.</p></div></div></td><td><div><div><p>W-13570959</p></div></div></td></tr><tr><td><div><div><p>In the API Console, AsyncAPIs no longer show the Headers and Payload sections in the Documentation panel.</p></div></div></td><td><div><div><p>W-13570967</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions.</p></td><td><p>W-13514487</p></td></tr><tr><td><p>The API Console is not rendering APIs properly.</p></td><td></td><td><p>W-13565177, W-13569134, W-13570941, W-13570959 and W-13570967</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue Resolution</p></td><td><p>ID</p></td></tr><tr><td><p>When a portal is disconnected and the MuleSoft organization is linked again to the same Salesforce organization, the styling changes are now saved during the guided styling set up.</p></td><td><p>W-13505196</p></td></tr><tr><td><p>The search process is now improved when entering an API name in the search box.</p></td><td><p>W-13570503</p></td></tr><tr><td><p>An error message now displays when you try to change the Salesforce domain for a linked organization.</p></td><td><p>W-13580841</p></td></tr><tr><td><p>A user session now validates whether it is using the same Salesforce Organization ID that was used when connecting the portal.</p></td><td><p>W-13602052</p></td></tr><tr><td><p>An External Identity license check is now validated before the connection process.</p></td><td><p>W-13643584</p></td></tr><tr><td><p>An asset with an enumeration custom field no longer causes deserialization errors.</p></td><td><p>W-13717720</p></td></tr></tbody></table>

## June 2023

**June 13, 2023**

MuleSoft announces the release of Anypoint API Experience Hub.

API Experience Hub is an API management platform and digital experience that enables organizations
to create vibrant API ecosystems within and outside the enterprise. API providers can share,
promote, and engage with their developer community. Developers and partners can find, explore, and
consume APIs designed anywhere from a single place.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><p>Known Issue</p></td><td><p>Workaround</p></td><td><p>ID</p></td></tr><tr><td><p>When a portal is disconnected and the MuleSoft organization is linked again to the same Salesforce organization, the styling changes are not saved during the guided styling set up.</p></td><td></td><td><p>W-13505196</p></td></tr><tr><td><p>In the Builder, an <strong>Insufficient Privileges Errors</strong> message displays when accessing the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>Log in to the Salesforce organization as a System Administrator and confirm you can access the <strong>Administration</strong> &gt; <strong>Login &amp; Registration</strong> page.</p></td><td><p>W-13518741</p></td></tr><tr><td><p>The Builder cannot access the current asset library of uploaded images.</p></td><td><p>See <a href="https://docs.mulesoft.com/api-experience-hub/troubleshooting#cannot-see-images-in-the-builder-preview-that-were-uploaded-when-creating-the-portal">Cannot See Images in the Builder Preview That Were Uploaded When Creating the Portal</a> for instructions.</p></td><td><p>W-13514487</p></td></tr><tr><td><p>The API Console is not rendering APIs properly.</p></td><td></td><td><p>W-13565177</p><p>W-13569134</p><p>W-13570941</p><p>W-13570959</p><p>W-13570967</p></td></tr></tbody></table>

## See Also

- [API Experience Hub documentation](https://docs.mulesoft.com/api-experience-hub/)

- [Troubleshooting](https://docs.mulesoft.com/api-experience-hub/troubleshooting)

- [Known Issues](https://help.salesforce.com/s/issues)
