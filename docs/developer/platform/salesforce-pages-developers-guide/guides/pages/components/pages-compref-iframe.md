---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11d19e626390da87bda206d8629c0aa929564d813970eff61b38b5cf0753dfb7
title: apex:iframe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-iframe.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-iframe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ae0df2d6b8b55ef18f83d9ecdb4df610238596c30955cb7bc8b6e10950e532c
products:
  - Salesforce Platform
---

# apex:iframe

A component that creates an inline frame within a Visualforce page. With a frame, you can keep some information visible while other information is scrolled or replaced.

This component supports [HTML pass-through attributes](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_html_features_pass_through_attributes.htm) using the html prefix. Pass-through attributes are attached to the generated `<iframe>` tag.

**note:** External websites included in Salesforce use iframes, which restrict features that can track users. When the external website is in an iframe, browser settings can prevent the external website from using local storage and receiving or writing third-party cookies in callouts to APIs.

To prevent clickjacking attacks, many websites, including https://salesforce.com, restrict browsers from rendering their pages in an inline frame. For example, if a page has its `X-Frame-Options` HTTP response header set to `sameorigin`, a browser can only load that page in an inline frame if the frame has the same origin as the page.

Also, to frame content from an external website that requires authentication, the authentication process can require a cookie. Because the external website is on a different domain than the Visualforce page, that cookie is a third-party cookie. When browsers block third-party cookies, you can’t load the authenticated content unless the website owner provides another authentication method.

## Example

```apex
<apex:iframe src="https://amazon.com" scrolling="true" id="theIframe"/>
```

The previous example renders the following HTML:

```html
<iframe
  height="600px"
  id="theIframe"
  name="theIframe"
  src="https://amazon.com"
  width="100%"
></iframe>
```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                                                                                                                                      | Required? | API Version | Access |
| -------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- | ----------- | ------ |
| `frameborder`  | Boolean        | A Boolean value that specifies whether a border surrounds the inline frame. If not specified, this value defaults to false.                                                                                                                      |           | 10.0        | global |
| `height`       | String         | The height of the inline frame expressed either as a percentage of the total available vertical space (for example, `height="50%"`) or as the number of pixels (for example, `height="300px"`). If not specified, this value defaults to 600 px. |           | 10.0        | global |
| `id`           | String         | An identifier that allows other components in the page to reference the inline frame component.                                                                                                                                                  |           | 10.0        | global |
| `rendered`     | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.                                                                                                                     |           | 10.0        | global |
| `scrolling`    | Boolean        | A Boolean value that specifies whether the inline frame can be scrolled. If not specified, this value defaults to true.                                                                                                                          |           | 10.0        | global |
| `src`          | String         | The URL that specifies the initial contents of the inline frame. This URL can either be an external website or another page in the application. For example, to render the static resource `MyAsset` on a separate domain from Visualforce:      |           | 10.0        | global |
| `title`        | String         | The text to display as a tooltip when the user’s pointer hovers over this component.                                                                                                                                                             |           | 10.0        | global |
| `width`        | String         | The width of the inline frame expressed either as a percentage of the total available horizontal space (for example, `width="80%"`) or as the number of pixels (for example, `width="600px"`).                                                   |           | 10.0        | global |

Example `src`:

```apex
<apex:iframe src="{$IFrameResource.MyAsset}" scrolling="true" id="theIframe"/>
```

**See Also**

- [Put Visualforce Pages on External Domains](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/quick-start/pages-quick-start-external-iframe.md)
- [Referencing Untrusted Third-Party Content with iframes](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/resources/pages-resources-iframe.md)
