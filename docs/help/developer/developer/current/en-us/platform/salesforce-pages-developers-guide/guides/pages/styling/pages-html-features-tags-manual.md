---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3aa45f74c61c40f707ece21d58c5177dbb80095facecd33b54c2ea81154e0a4
title: Manually Override Automatic <html> and <body> Tag Generation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/styling/pages-html-features-tags-manual.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-html-features-tags-manual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9e98f15ed5ce22460b6bf9fead9fb61588bb6707747fd75a177e51621a2238c
products:
  - Salesforce Platform
---

# Manually Override Automatic \<html> and \<body> Tag Generation

Use the `applyHtmlTag` and `applyBodyTag` attributes of the `<apex:page>` tag to suppress the automatic generation of `<html>` and `<body>` tags, in favor of static markup you add to the page yourself.

Here’s an example that illustrates how to do this:


```markup
<apex:page showHeader="false" sidebar="false" standardStylesheets="false"
    applyHtmlTag="false" applyBodyTag="false" docType="html-5.0">

<html>
    <body>
        <header>
            <h1>Congratulations!</h1>
        </header>
        <article>
            <p>This page looks almost like HTML5!</p>
        </article>
    </body>
</html>

</apex:page>

```

The attributes act independently of each other; you can use them in any combination of `true`, `false`, or unset. When both attributes are set to `true`, the default, automatic generation of `<html>` and `<body>` tags is preserved. When either is set to `false`, you are fully responsible for adding the corresponding tags to your markup. In this mode, Visualforce won’t prevent you from creating nonsense tag combinations or attributes that give even modern browsers fits.

**note:** A `<head>` section is always generated if required, regardless of the values for `applyHtmlTag` and `applyBodyTag`. For example, a `<head>` tag is generated if you use `<apex:includeScript>` or `<apex:stylesheet>` tags, set the page `title`, and so on.

There’s one exception to this rule. If `applyHtmlTag` is set to `false` and there are no other elements in the page except for `<apex:includeScript>`, no `<head>` is generated. For example, the following code automatically adds `<body>` tags, but *doesn’t* add a `<head>` section:


```markup
<apex:page showHeader="false" applyHtmlTag="false">
<html>
    <apex:includeScript value="//ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js"/>
</html>
</apex:page>

```

This behavior shouldn’t cause problems for real-world pages.

The `applyHtmlTag` attribute is available on the `<apex:page>` tag for Visualforce pages set to API version 27.0 or higher. The `applyBodyTag` attribute is available on the `<apex:page>` tag for Visualforce pages set to API version 28.0 or higher. They both have the following additional restrictions:

-   The `showHeader` attribute must be set to `false` for the page, for example, `<apex:page showHeader="false">`.
-   The `contentType` attribute must be set to “text/html” (the default).
-   The values for the top level, or outermost, `<apex:page>` tag are used; `applyHtmlTag` and `applyBodyTag` attributes on pages added using the `<apex:include>` tag are ignored.

**See Also**  


-   [Using a Custom Doctype](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-styling-doctype.md)
-   [Creating an Empty HTML5 “Container” Page](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-html-container-page.md)

