---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 711c746e31a66165073b5a6eb48ebf618d33b4999ed7f7d238f3162df8f5cece
title: Pick a Component to Migrate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-decide.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-decide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a5ee56b9f0cd6395e8d970c9c9591d18dc65a9201c07af7f8b53a582148950d
products:
  - Salesforce Platform
---
# Pick a Component to Migrate

To decide whether to migrate a component, first understand how Aura components and web components work together, and then evaluate how and where the component is used.

Before you pick a component to migrate, make sure that you [understand the concept of facets in Aura components](https://developer.salesforce.com/docs/platform/lwc/interop/interop-aura-composition.md).

Let’s review the most important facts about how Lightning web components and Aura components work together.

- Lightning web components and Aura components can co-exist in the same runtime.
- An Aura component can contain a Lightning web component.
- A Lightning web component can’t contain an Aura component.
- If an Aura component has facets that contain other Aura components, you must migrate those other Aura components too.
