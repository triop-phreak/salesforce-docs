---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c03edef3d8394fb2446a92fa407b5f7a62c672ed6bbce38d3f2900daa7a16b5c
title: iscomment Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/isml/b2c-iscomment.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-iscomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 205ceab65cf3227cab341199a2e0ae56d2be76dc256cf82f25036d7ef59e6fed
products:
  - B2C Commerce
---
# iscomment Element

Document your templates and include reminders or instructions for yourself and others who work with the system that aren’t available to anyone who "views source" on the page.

## Syntax

```
<iscomment>
  ...
</iscomment>
```

The alternative usage of the following has been deprecated as of 03/06/2009.

```
<!---  --->
```

**note:** We recommend that you use the standard `<iscomment>` syntax. However, using this syntax doesn't cause a failure.

## Purpose

Anything enclosed in an `<iscomment>... </iscomment>` structure isn't parsed by the template processor and doesn't appear in the generated storefront page.

HTML comments created by surrounding the text with the character strings `<!--`and -`->` are now deprecated. This is because this commenting method provides no confidentiality. Anyone can use a browser's **View** > **Source** menu to see the HTML code, including the comments.

## Example

```
<iscomment>
This comment isn't sent to the browser and isn't visible in the page source.
</iscomment>
```
