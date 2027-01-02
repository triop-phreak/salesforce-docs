---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 734596fc38172db226b86bb282839f35604fb810546d508259cffd1ae909bfb3
title: Formatted Url
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedUrl/aura-formatted-url.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b29df0e2d8372d3175e59941fb80842e8a12a8b7f501fba7e98bb92dcbfe63ec
products:
  - Salesforce Platform
---

# Formatted Url

**`lightning:formattedUrl`**

Displays a URL as a hyperlink. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-url`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-url.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedUrl` component displays a URL using an anchor `<a>` tag with an `href` attribute. The `value` can be a relative or absolute URL. An absolute URL uses a protocol like `http://`, `https://`, and `ftp://`, followed by the domain name and path. The component renders the link using the `http://` protocol by default.

URLs without a protocol use the host domain's protocol. For example, `www.example.com` is prefixed with `https://` if the host domain's protocol is `https://`.

To customize the displayed text, provide a `label`. Otherwise, the URL passed into `value` is used as the displayed text.

```html
<aura:component>
  <lightning:formattedUrl
    value="https://salesforce.com"
    label="Visit salesforce.com"
    target="_blank"
  />
</aura:component>
```

If you don't provide a protocol, `http://` is prefixed to the URL by default. The rendered HTML of the previous example uses `https` because the protocol is specified.

```html
<a href="https://salesforce.com" target="_blank">Visit salesforce.com</a>
```

By default, clicking the link takes you to the URL in the same frame where it was clicked.

## Creating Absolute URLs

To create an absolute URL, set the `value` attribute using one of these patterns.

- www.salesforce.com
- http://www.salesforce.com
- https://developer.salesforce.com/docs/component-library

`http://` is inserted before a value like `www.salesforce.com` or `my/path`, which does not begin with a slash. This creates an absolute URL like `http://www.salesforce.com` or `http://my/path`. This behavior is contrary to that of the anchor `<a>` tag where omitting the leading slash results in a relative path from the current directory.

This example displays an absolute URL and uses the provided `value` as the `href` value for the `<a>` tag.

```html
<aura:component>
  <lightning:formattedUrl value="https://www.salesforce.com" />
</aura:component>
```

URLs without a protocol use the host domain's protocol. For example, `www.example.com` is prefixed with `https://` if the host domain's protocol is `https://`.

```html
<a href="https://www.salesforce.com"> https://www.salesforce.com </a>
```

## Creating Relative URLs

To create a relative URL, set the `value` attribute using one of these patterns.

- index.html
- /my/path
- ./my/path
- ../my/path

If the `value` includes a leading slash in the path like `/my/path`, the resulting URL is root-relative and uses the domain of the page as the prefix. For example, if the current page is located on `example.com/directory/`, the resulting URL is `http://example.com/my/path`. To create a URL from the current directory, start the URL with a dot-slash like `./my/path`. To create a URL to the parent directory of the current page, start the URL with dot-dot-slash like `../my/path`.

A relative URL navigates to a path within the current site you're on.

```html
<aura:component>
  <!-- Resolves to http://current-domain/my/path -->
  <lightning:formattedUrl value="/my/path" />
</aura:component>
```

The rendered HTML looks like this. Clicking the URL takes you to `http://current-domain/my/path`.

```html
<a href="/my/path">/my/path</a>
```

## Specifying a Target

Use the `target` attribute to change where the link should open. If you don't provide a target, `lightning:formattedUrl` uses the `_self` target value.

Supported `target` values are:

- `_blank`: Opens the link in a new window or tab. In a mobile hybrid app like the Salesforce mobile app, the link is handled similar to `_self` and opens inside the app if possible.
- `_self`: Opens the link in the same frame as it was clicked. This is the default behavior. In Lightning Experience and Experience Builder sites, the link is opened in a new tab if it cannot be opened inside the app. We recommend that you use [`lightning:navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-navigation.html) to create links within Lightning Experience and Experience Builder sites.
- `_parent`: Opens the link in the parent frame. If there's no parent, this is similar to `_self`.
- `_top`: Opens the link into the top-level browsing context. If there's no parent, this is similar to `_self`.

For more information about link targets, see the [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a).

## Usage Considerations

We recommend using absolute URLs where possible as they can prevent duplicate content to improve search engine optimization. Having your internal links as relative URLs can also expose the structure of your website.

`lightning:formattedUrl` does not support email addresses or phone numbers. To create an email address with the `mailto:` protocol, use `lightning:formattedEmail`. To create a phone number with the `tel:` protocol, use `lightning:formattedPhone`.

The framework handles navigation for you, so there's no need to provide onclick behavior with `lightning:formattedUrl`.

To create a link with a custom onclick event handler, use the HTML anchor tag `<a>` instead. To create a URL that navigates to another page in Salesforce, use [`lightning:navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-navigation.html).



**Specifications**



