---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ef057a89758dfb9f686cb988a5ee0915cdb71f048ab2e1e12dd5a57cdf0ea3d
title: Personalization Template System
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/personalization-template-system.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/personalization-template-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e6af53836343cb130d277008d01d5e6c7aaf739b83c4e38fedbac954a32cbb3
products:
  - Salesforce Personalization
---
# Personalization Template System

Marketing Cloud Personalization's template system, composed of Web Templates & Server-Side templates, provides developers with the ability to customize and configure templates to support their business user's use case needs. A template developer has complete control over each component of the template and can determine which aspects of the campaign experience a business user can manipulate. After a developer publishes a template for a business user to use in a campaign, it becomes a reusable tool in the business user's optimization arsenal that allows a business to test and learn at speed.

While developers can configure custom templates from scratch, Personalization accounts are equipped with various global templates specifically designed to cover some of the most common and powerful use cases. These templates require minimal edits to leverage out of the box or can act as the starting point for new template creation. The global templates are great use case accelerators and living/breathing examples of template code in action.

For more information on global templates, see [Web Campaign Template Properties](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_template_properties.htm) on Salesforce Help.

## Template Implementation Options

Personalization has two types of templates available for developers to configure.

- **Web Templates:** Web templates consist of four essential parts: Server-Side Code, Client-Side Code, Handlebars, and CSS. They are used when the Personalization module of the Salesforce Interactions SDK is responsible for rendering the campaign experience on the client's site. Web templates also leverage the web content zones mapped during the website implementation. They determine where a campaign can render on the website.
- **Server-Side Templates:** Server-side templates only use server-side code and are used to pass a JSON payload with customer or campaign response data for another system to consume and render.

## Template Context

Data that we refer to as the `context` drives the content displayed in templates. The data in the `context` is derived server-side by Personalization from the configuration of the campaign that is using the template. After it is derived on the server, the `context` is passed to the client browser, where the client-side JavaScript can choose what to do with it, including joining the `context` with the HTML and rendering it.

## Template Components

The following documents include information and instructions on approaching each component of a template.

- [Template Handlebars](https://developer.salesforce.com/docs/marketing/personalization/guide/templates/web-template-handlebars.md)
- [Template CSS](https://developer.salesforce.com/docs/marketing/personalization/guide/templates/web-template-css.md)
- [Template Client JavaScript](https://developer.salesforce.com/docs/marketing/personalization/guide/templates/template-client-javascript.md)
- [Template Server TypeScript](https://developer.salesforce.com/docs/marketing/personalization/guide/templates/template-server-typescript.md)

## Global Web Templates

Personalization provides several [pre-built global templates](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_template_properties.htm) for common personalization use cases. Examples of pre-built global templates include hero banners, popups, product recommendations, info bars, and so on. These templates are highly customizable to suit individual needs and can save developers a significant amount of time over creating a template from scratch. New global templates are being developed and released regularly to meet a variety of web channel campaign use cases.

To use a global web template, do the following.

1. Choose the global template that most closely matches your business use case.
2. Clone the template.
3. Modify the template code to meet business requirements.

For developer guidance in completing the preceding tasks and best practices for working with global web templates, refer to the [Get Started with Global Web Templates](https://developer.salesforce.com/docs/marketing/personalization/guide/templates/get-started-global-web-templates.md) documentation.

## See Also

- [_Salesforce Help_: Web Campaign Template Properties](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_template_properties.htm)
