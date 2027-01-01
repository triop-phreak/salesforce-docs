---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07071f6f5ebc19980f831f0869e27b35949414f1270356a2ea4ae9e6e2ea86c4
title: Use Complex Template Expressions in Your Lightning Web Components (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_lwc_cte.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_cte.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1faf2f6a9e553d5a770b18df4c2ae5ecbb8cc385c7198a16dd19d7cf891e086
description: Add sophisticated presentation logic to your Lightning web component template files, and remove extra code from your component implementation. A component that renders a user interface can now use complex JavaScript expressions directly in its HTML template file. Use complex template expressions anywhere you use basic properties.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Complex Template Expressions in Your Lightning Web Components (Beta)

Add sophisticated presentation logic to your Lightning web component template files, and remove extra code from your component implementation. A component that renders a user interface can now use complex JavaScript expressions directly in its HTML template file. Use complex template expressions anywhere you use basic properties.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Complex template expressions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Where:** This change applies to Lightning web components in Lightning Experience, Experience Builder sites, and all versions of the mobile app in all editions.

**Why:** One superpower of Lightning Web Components is the templating system, which uses the virtual DOM to render components intelligently and efficiently. Complex template expressions extends this capability to include a comprehensive subset of JavaScript expressions, enabling more dynamic and expressive templates while maintaining your components' performance characteristics and security model.

**How:** Complex template expressions can be used anywhere basic properties could previously be used. You must set the `apiVersion` of your component to 66.0 or later to enable complex template expressions for that component.

For documentation and examples, see [Template Expressions](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions.html) the Lightning Web Components Developer Guide.