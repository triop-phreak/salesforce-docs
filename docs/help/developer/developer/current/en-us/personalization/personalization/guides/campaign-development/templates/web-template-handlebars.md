---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 445d95fcb6b7f280829a9df123b6feadadfb6e12bc00fefcfec192aff313bf70
title: Web Template Handlebars
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/templates/web-template-handlebars.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-handlebars.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 133eb0931c678bc08f5da1d226d71d94dbf4591dafb8357604ce5f4cf44f6e18
products:
  - Salesforce Personalization
---
# Web Template Handlebars

With the Handlebars Templates Gear enabled, HTML received with a web campaign is rendered using [Handlebars](https://handlebarsjs.com/guide/#what-is-handlebars) templated HTML.

**note:** The preceding link to the external **Handlebars** site is for information purposes only. Some of the code structures and functions of the Handlebars templating language are incorporated as part of the Personalization module of the Salesforce Interactions SDK when the Handlebars Templates Gear is installed and enabled. The Handlebars Templates Gear is installed with Marketing Cloud Personalization and enabled by default, but a Personalization administrator can disable or enable this Gear.

## Handlebars Templated HTML

Handlebars is a simple HTML templating language that uses a template and an input object to generate HTML. A Handlebars expression is an opening double-brace `{{`, some contents, followed by a closing double-brace `}}`. The following is an example of a simple Handlebars expression.

```handlebars
<p>{{firstname}} {{lastname}}</p>
```

In creating templates, developers enter Handlebars template code in the template editor's **Handlebars** tab. On executing a Handlebars template within a Personalization web template, each Handlebars expression is replaced with values from the specified input object. In Personalization web templates, the template variables in the Handlebars expressions are populated by the [Web Template Context](https://developer.salesforce.com/docs/marketing/personalization/web-campaigns-templates.md#web-template-context) provided by the [Client JavaScript](https://developer.salesforce.com/docs/marketing/personalization/guide/template-client-javascript.md) objects specified in the **Clientside Code** tab.

## See Also

- _Salesforce Developers_: [Content Security Policies and Personalization JavaScript Beacon Directives](https://developer.salesforce.com/docs/marketing/web-integration/content-security-policies-javascript-beacon-directives.md)
- _External Link_: [Handlebars JS](https://handlebarsjs.com/guide/#what-is-handlebars)
