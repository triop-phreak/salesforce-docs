---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ba19768c5d70b3e657080bfaa5978f3c2f50f2ae520e267db18f4af1fc83366
title: AI Tags for LWCs and Aura Components Are No Longer Supported
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lwc_ai_tags_unsupported.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_ai_tags_unsupported.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc4b93c1d3e2987fa7204abc82dbd9d07bc29372adfc3f7dde9599c405d6cc7
description: Starting in Winter '27, the platform throws an error if you add an <ai> tag to Lightning web component configuration files or the equivalent <design:ai> tag to Aura component design bundles. Components that included these tags before the Winter '27 release continue to work as expected. Previously, you could implement these tags to add AI descriptions for custom components.
products:
  - Cross Cloud
release: "264"
---
# AI Tags for LWCs and Aura Components Are No Longer Supported

Starting in Winter '27, the platform throws an error if you add an `<ai>` tag to Lightning web component configuration files or the equivalent `<design:ai>` tag to Aura component design bundles. Components that included these tags before the Winter '27 release continue to work as expected. Previously, you could implement these tags to add AI descriptions for custom components.

**Where:** This change applies to Lightning Experience in all editions.

**How:** If you add an `<ai>` or `<design:ai>` tag to a component in Winter ’27 or later and try to deploy it, then the deployment fails with this error: `AI metadata (the ‘ai field’) can no longer be added to components.` For more information, see [Lightning Web Components Developer Guide: XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html).