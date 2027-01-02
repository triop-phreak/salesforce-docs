---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccca8dc4fe71a1705a64dde5c8fa388c0ba1272801745b579e90fab3bd9970b9
title: Salesforce CMS Extensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-extensions/cms-extensions-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd9e53ea6744967c9225a37c68d32bcec23957f6dc5ed723055b24c3fd2769f8
products:
  - Salesforce CMS
---
# Salesforce CMS Extensions

Extensions in Salesforce CMS are custom Lightning web components (LWC) that provide context-aware and third-party productivity tools inside the content editor. Extensions are available to content in both General and Marketing CMS workspaces, and extensions have access to read and write content. Create extensions that are available to all content types, or to a select few content types. If you're working in Marketing Cloud Next, you can create extensions for specific components within marketing content, such as a paragraph or HTML component in an email or landing page.

For example, build extensions that enable content authors or marketers to:

- Generate content with AI tools, from short paragraphs to entire marketing assets
- Check content for brand voice and tone standards
- Add assets, such as images, from third-party Digital Asset Management (DAM) systems
- Review and edit content within specified components

**note:** Extensions are available to content only in enhanced CMS workspaces. Previously, extensions were known as "Sidebar Extensions," and they appeared in the sidebar of the CMS content editor. Any sidebar extensions that you built or installed previously now appear in the new extensions menu, and they open in a floating panel. Test any existing extensions in the editor to make sure that they work and appear as expected, specifically those extensions that you built before Spring '26.

## Prerequisites

To build CMS extensions, you need:

- Experience in configuring and deploying [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html)
- Familiarity with [Apex controllers](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/controllers_server_apex.htm)
- A development environment prepared with Salesforce DX
- An external AI Service API key for secure callouts

## Build Your Extension

Depending on your extension use case, follow one of these topics.

- [Build Extensions for Salesforce CMS](https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-build-general.md)—build an extension that works with CMS content types in general workspaces, such as news, document, or image content.
- [Build Extensions for Content in Marketing Cloud Next](https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-build-marketing.md)—build an extension that targets marketing content types and specific components, such as paragraphs or HTML blocks in emails and landing pages.

## Deploy Your Code and Package Your Extension

Deploy your Apex and LWC code to your Salesforce org by using one of these packaging methods.

- If you're an ISV partner, use [Second-Generation Managed Packaging](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm) to distribute and manage your extension securely on AgentExchange.
- Otherwise, you can use an [Unlocked package](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_intro.htm) to deploy your extension across your own org.

## See Also

- _GitHub Repository_: [CMS-sideBarExtensions](https://github.com/salesforce-experiencecloud/CMS-sideBarExtensions)
