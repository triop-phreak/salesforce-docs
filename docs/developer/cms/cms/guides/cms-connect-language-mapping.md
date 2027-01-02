---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d92eb48bf27966a801d5c36fafba1b608204b9a19e4146b88a11834c59ff1543
title: Set Up Language Mapping in Your CMS Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-language-mapping.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-language-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54718cbe4ead4a79bba9ead1118fc78a5f1bb7e19f937276523aec8a14b8a9a
products:
  - Salesforce CMS
---
# Set Up Language Mapping in Your CMS Connection

Language Mapping allows you to have copies of your entire site in other languages. It doesn’t matter how your languages are named in your CMS. Use language mapping to configure a mapping to Salesforce languages.

In AEM, language names are in the directory `/content/projectname/{language}`.

## Example

The directory for French is:

```html
/content/projectname/{language}/fr
```

So `fr` is the CMS Language, which you can map to the Salesforce language `French`.

## Enable All Mapped Languages in Your Site

Let’s say you mapped all the languages from your CMS to Salesforce languages. That doesn’t necessarily mean all those languages are enabled in your site. To check, go to Experience Builder, and click **Settings** | **Languages**. If any are missing, add them.

## Map Languages Enabled in Your Site That Aren't in Your CMS

Your site can have some languages enabled that don’t exist in your CMS. You can also map these languages to define which language the CMS content displays in.
