---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7e7c56877ca2c5bf9d6da8b6a9e1056257298b21e76a836becb00698c87b0b4
title: HTML Comments and IE Conditional Comments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/styling/pages-html-features-ie-conditional-comments.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-html-features-ie-conditional-comments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 257d07753e186e3e90381c27a5315c758021e6399b5f0471f0d99ab34f3fe65b
products:
  - Salesforce Platform
---

# HTML Comments and IE Conditional Comments

Visualforce removes most HTML and XML comments from the page before rendering, without processing their contents. Internet Explorer conditional comments, however, *won’t* be removed, allowing you to include IE-specific resources and meta tags.

Visualforce doesn’t evaluate anything enclosed within standard HTML comments (`<!-- -->`), whether the comments are single line or multiline. For non-Internet Explorer comments, the Visualforce compiler replaces the contents of the HTML comment with asterisks. This replacement makes HTML comments unsuitable for commenting out JavaScript code in older browsers.

[Internet Explorer conditional comments](http://msdn.microsoft.com/en-us/library/ms537512.aspx) are most commonly used to address browser compatibility issues, generally with older versions of IE. Although conditional comments work wherever they’re used on the page, they’re frequently placed inside the page’s `<head>` tags, where they can be used to include version-specific stylesheets or JavaScript compatibility “shims.”

To place conditional comments inside a page’s `<head>` tag, disable the standard Salesforce header, sidebar, and stylesheets, and add your own `<head>` and `<body>` tags:


```apex_page
<apex:page docType="html-5.0" showHeader="false" standardStylesheets="false">
    <head>
      <!-- Base styles -->
      <apex:stylesheet value="{!URLFOR($Resource.BrowserCompatibility, 'css/style.css')}"/>
        
      <!--[if lt IE 7]>
          <script type="text/javascript" 
              src="{!URLFOR($Resource.BrowserCompatibility, 'js/obsolete-ie-shim.js')}>
          </script>
          <link rel="stylesheet" type="text/css" 
              href="{!URLFOR($Resource.BrowserCompatibility, 'css/ie-old-styles.css')}" />
      <![endif]--> 
    
      <!--[if IE 7]>
          <link rel="stylesheet" type="text/css" 
              href="{!URLFOR($Resource.BrowserCompatibility, 'css/ie7-styles.css')}" />
      <![endif]-->
    </head>

    <body>
        <h1>Browser Compatibility</h1>
        <p>It's not just a job. It's an adventure.</p>
    </body>
</apex:page>
```

Visualforce doesn’t support or evaluate Visualforce tags, for example, `<apex:includeScript/>`, within standard HTML comments. However, it will evaluate the following expressions within IE conditional comments:

-   Global variables, such as `$Resource` and `$User`
-   The `URLFOR()` function

See [Microsoft’s documentation for Internet Explorer conditional comments](http://msdn.microsoft.com/en-us/library/ms537512.aspx) for further details of how to use them.

