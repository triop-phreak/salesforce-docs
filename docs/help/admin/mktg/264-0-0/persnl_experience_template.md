---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50b69b8bde735dbcf824e2dcf0571b61b317e0f44fbd2e23af90bbce954fd6a4
title: Experience Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3e336d25caf0d852d78f9266f9172b03fbb347718a3d70a15b9ce1c6a5920a
description: An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Experience Templates

An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note Salesforce automatically migrates any templates that you previously created to experience templates. If migration doesn't occur, contact Salesforce Customer Support.

Instead of hard-coding logic into your site's sitemap or SDK, you define how data is processed directly within the Personalization app. A single template can handle different data scenarios, such as displaying "Recent Articles" or "Recommended Products".

## Ways to Build Templates

An experience template supports different template types, each suited to a different kind of experience.

Handlebars

Create dynamic web content by separating visual structure from data using this simple HTML templating language. Configure and inject personalized HTML content into your website pages to match your website styles. See [What is Handlebars?](https://handlebarsjs.com/guide/#what-is-handlebars).

Handlebars with JavaScript

Create personalized HTML with Handlebars, and use CSS to style the content. Add optional JavaScript to customize what happens before and after the HTML renders on the page. For example, wait for a visitor interaction before rendering, or initialize a product carousel after HTML is added to the page. Use a revert hook to undo custom changes when you cancel a preview in Web Personalization Manager. See \[REFERENCE TO ADD: JavaScript in Web Experience Templates\].

Agent Script

Create experience templates to build and power agentic experiences. Agent Script combines natural language instructions for conversational tasks with programmatic expressions for business rules. Use expressions to define if-then-else conditions, transitions, and loops to build predictable, context-aware workflows. This template type manages state variables and specifies when an agent transitions between topics or sequences actions. See [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&type=5&language=en_US).

## Global Templates

For complete control over layout and logic, you can code a custom experience template from the ground up. To get a headstart, try a preconfigured blueprint. These global templates offer a streamlined way to create an experience template without extensive manual configuration.

By starting with a global template, such as a hero banner template, you start with a standard structure and logic. The template includes recommended data mappings and guidance for Data 360 ingestion. Use it as a foundation, and then modify it for your brand's specific design and requirements.

While the experience template controls what appears in the final output, a global template is for internal use and helps you build that experience template faster.

## Variables

Variables connect an experience template to fields in a Personalization Content Schema. For example, map a product image variable to a field that contains an image URL. This mapping keeps customer-specific field names out of the template code, so you can reuse the template with different content schemas. See [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5 "Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.").