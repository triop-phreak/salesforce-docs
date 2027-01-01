---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cde3f47dad66839a83ee7f8e425e18308646645e5e259065bc5d315e1a9998d5
title: Create Theme Layouts in an LWR Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-theme-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-theme-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 653aa7f4f8374a9ec7782299c549e041f9f62acd97f2c723412e2c32c5b86aab
products:
  - Experiences
---

# Create Theme Layouts in an LWR Site

Theme layouts and theme layout components define the shared regions of LWR site pages. A theme layout component determines the header and footer for a site page and often includes navigation, search, and a user profile menu. You use the theme layout component in a theme layout and then assign the theme layout to a page. That way, every site page that you assign the theme layout to shows the same header and footer. LWR sites come with some theme layouts and theme layout components, and you can create your own.

Let’s say that you have a primary theme layout for your site that uses the Scoped Header and Footer theme layout component. The Scoped Header and Footer component includes your logo, a navigation menu, and a user profile menu in the header, and contact links in the footer. Now you want to add a Create Case button to the header on your knowledge base page only. You can create a theme layout called Knowledge Base, apply it to the knowledge base page, and add the button to the header.

1.  In **Settings** | **Theme**, click **New Theme Layout**.

2.  Enter the name of the new theme layout, assign your chosen theme layout component to the new layout, and save the change.

    In this example, you add the Scoped Header and Footer theme layout component to your new Knowledge Base theme layout. Because Scoped Header and Footer includes your logo, the navigation menu, and the user profile menu in the page header, the new theme layout also includes those elements.

    ![Theme panel in Experience Builder showing Theme Layouts](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_theme_layout_panel.png)

3.  From the Pages menu in Experience Builder, select the page where you want to apply the new theme layout. In this example, you choose your site’s knowledge base page.

4.  In the page settings, select **Override the default theme layout for this page**, and then select your new theme layout.

5.  On the page itself, add your desired component or components to the header or footer. In this example, you add a Button component to the header.

    Now the header with the button appears on your knowledge base page, and the other pages on your site show the header without the button.


**tip:** To create your own theme layout component, see the Theme Layout section in [Create Custom Layout Components](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-layout.md).

On sites created with the Build Your Own (LWR) template, additional layout options are available on pages whose theme layout uses the Scoped Header and Footer theme layout component. In **Theme** | **Theme Layout Settings**, select

-   **Fix theme header** when you want the entire header region to always remain visible at the top of the page.
-   **Hide theme footer** when you want to hide the footer from view.
-   **Position theme footer at page bottom** when you want the footer region to sit at the bottom of the page. Depending on the page length, site visitors could be required to scroll down to see the footer.

![Theme Layout Settings panel in the Experience Builder Theme tab](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_theme_layout_settings_panel.png)

These choices are also available in **Settings** | **Theme** in the property settings for any theme layout component of the type Scoped Header and Footer.

**note:** When you change a theme layout, for example by fixing the theme header, that change appears on every page where this theme layout is assigned.

