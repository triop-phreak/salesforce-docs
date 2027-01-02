---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03978c9a111205006a1bda1f83605177d4baa7b369900569f5a61f8f98a126d9
title: Creating Your First Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/quick-start/pages-quick-start-hello-world.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-hello-world.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4db2c003086b5ad09b75fa68fda35737a7e2325906d2f7ac8ffd20e0169e46b6
products:
  - Salesforce Platform
---

# Creating Your First Page

With [development mode enabled](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/tools/pages-tools-intro.md#tools-for-visualforce-development), you can create your first Visualforce page by entering a URL for the page in your browser's address bar as follows:

```nolang
https://MyDomain_login_URL/apex/myNewPageName
```

For example, if you want to create a page called “HelloWorld” and your Salesforce organization uses `MyDomain_login_URL`, enter http://_MyDomain_login_URL_/apex/HelloWorld.

Because the page does not yet exist, you are directed to an intermediary page from which you can create your new page. Click **Create Page _\<myNewPageName>_** to create it automatically.

**note:** If you do not have Visualforce development mode enabled, you can also create a new page from Setup by entering `Visualforce Pages` in the `Quick Find` box, then selecting **Visualforce Pages**, and then clicking **New**.

Visualforce pages can always be edited from this part of setup, but to see the results of your edits you have to navigate to the URL of your page. For that reason, most developers prefer to work with development mode enabled so they can view and edit pages in a single window.

![A new Visualforce page displayed above the Visualforce Page Editor](https://developer.salesforce.com/media/salesforce-pages-developers-guide/pages_quick_start_page_default.png "A New Visualforce Page")

You now have a Visualforce page that includes default text. To edit your new page, click the **Page Editor** bar that appears at the bottom of the browser. It expands to show you the following Visualforce markup:


```markup
<apex:page>
    <!-- Begin Default Content REMOVE THIS -->
    <h1>Congratulations</h1>
    This is your new Apex Page: HelloWorld
    <!-- End Default Content REMOVE THIS -->
</apex:page>
```

This default markup includes the only required tag for any page— the `<apex:page>` tag that begins and ends any page markup. Embedded within the start and close `<apex:page>` tags is plain text, some of which is formatted with a standard HTML tag, `<h1>`.

As long as you keep the required `<apex:page>` tag you can add as much plain text or valid HTML to this page as you want. For example, after entering the following code and clicking **Save** in the Page Editor, the page displays the text “Hello World!” in bold:


```markup
<apex:page>
    <b>Hello World!</b>
</apex:page>
```

**tip:** Pay attention to warnings—the Visualforce editor displays a warning if you save a page with HTML that does not include a matching end tag for every opened tag. Although the page saves, this malformed HTML might cause problems in your rendered page.

