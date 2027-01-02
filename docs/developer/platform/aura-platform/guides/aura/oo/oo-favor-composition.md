---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66f0ed78540d23832a2aaffdc31968b642e5271b521d4aaf6769b16069f714c8
title: Favor Composition Over Inheritance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/oo/oo-favor-composition.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/oo-favor-composition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 084b88be4c951eab6898f2c45f5db96beae70117209c880d8402ae8e5bbcf8a7
products:
  - Salesforce Platform
---

# Favor Composition Over Inheritance

Aura supports inheritance, but it favors composition. When possible, use composition.

When you create an Aura component, you use a mix of inheritance and composition. For example, when you create an application or a component, you extend one of the default base components: `aura:application` or `aura:component`. That’s inheritance and it works well. However, when you create a custom component that extends another component, inheritance can get a little more complicated.

Component composition happens when you nest a component in another component. To build a component body, you add components within the body. This component composition enables you to build complex components from simpler building-block components.

Why use composition? Because code reuse and testing become easier.

Also, one feature of inheritance works differently in Aura than it does in most languages and frameworks. This difference makes inheritance lose some of its charm.

When you instantiate a Java class you create one instance, no matter how long that class’s inheritance path is. Not so in Aura. Aura creates one instance of the subclassed component and one instance of its parent. The more levels of inheritance, the more component instances are created. Inheritance consumes more memory and processor resources than you might expect.

