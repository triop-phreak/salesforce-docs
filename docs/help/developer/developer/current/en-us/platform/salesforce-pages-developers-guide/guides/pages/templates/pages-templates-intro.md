---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f97604349f4f47cc477dde1ca2ec2e25e9b2d6807883a7ad28bac2a4c43c4b8c
title: Templating with Visualforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/templates/pages-templates-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-templates-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f33ecfa414e62d961123f752004b0553847e6296b38fb5051aeb7f3af3fce32
products:
  - Salesforce Platform
---

# Templating with Visualforce

Visualforce provides several strategies for reusing similar content across multiple Visualforce pages. The method you choose depends on how flexible you need your reused template to be. The more flexible a templating method is, the more any implementation of a template using that method can be modified. The following template methods are available, in order of most to least flexible:

## Defining Custom Components

Similar to the way you can encapsulate a piece of code in a method and then reuse that method several times in a program, you can encapsulate a common design pattern in a custom component and then reuse that component several times in one or more Visualforce pages. Defining custom components is the most flexible templating method because they can contain any valid Visualforce tags and can be imported without restrictions into any Visualforce page. However custom components should not be used to define reusable Visualforce pages. If you want to reuse the content of an entire Visualforce page, choose one of the other two templating methods.

## Defining Templates with `<apex:composition>`

If you want to define a base template that allows portions of the template to change with each implementation, use the `<apex:composition>` component. This templating method is best for situations when you want to maintain an overall structure to a page, but need the content of individual pages to be different, such as a website for news articles where different articles should appear with the same page layout.

Through this technique, you can also define a template from a PageReference returned by a controller.

## Referencing an Existing Page with `<apex:include>`

If you want the entire content of a Visualforce page inserted into another page, use the `<apex:include>` component. This templating method is best for situations when you want to replicate the same content in multiple areas, such as a feedback form that appears on every page of a website.

Templates made with `<apex:insert>` and `<apex:composition>` should only be used when you want to reference an already existing Visualforce page. If you require only a set of components to be duplicated, use custom components.

