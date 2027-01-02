---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f79ee95f8864e8d74eac336ea8337878728d5bc4b037adfcacf1928167a5d28
title: Creating a Custom Controller Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/quick-start/advanced/pages-quick-start-controller-shell.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-controller-shell.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d49c156f03f63f38151c9d1874fc62f4b8cc0e545f7e79c1b3cdaaeaab5032c
products:
  - Salesforce Platform
---

# Creating a Custom Controller Class

A custom controller is simply an Apex class. For example, the following code is a valid, though ineffective, controller class:


```controller
public class MyController {

}
```

You can create a controller class and add it to your page in two different ways:

-   Add the controller attribute to your page and use a “quick fix” to create the controller class on the fly:

    1.  In the page editor, add the controller attribute to the `<apex:page>` tag. For example:

        
        ```markup
        <apex:page controller="MyController">
            <apex:pageBlock title="Hello {!$User.FirstName}!">
                This is your new page.
            </apex:pageBlock>
        </apex:page>
        ```

    2.  Use the quick fix option to automatically create a new Apex class named MyController.
-   Create and save the controller class in the Apex editor of your choice, and then reference it in your page:

    1.  In the application, from Setup, enter “Apex Classes” in the `Quick Find` box, then select **Apex Classes** and click **New** to create a new class.
    2.  Return to your page and add the `controller` attribute to the `<apex:page>` tag as described in the example above.

**note:** A page can only reference one controller at a time. You can’t use both the `standardController` attribute and the `controller` attribute in an `<apex:page>` tag.

As soon as you save a page that references a valid custom controller, a second Controller editor tab is available next to the Page Editor. This editor allows you to toggle back and forth between your page markup and the Apex that defines the page’s logic.

![A Visualforce page displaying a callout to the Controller Editor](https://developer.salesforce.com/media/salesforce-pages-developers-guide/pages_quick_start_page_controller_editor.png "The Custom Controller
                    Editor")

