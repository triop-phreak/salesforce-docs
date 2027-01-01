---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22973296d7803d72b825a06dc828954b4e82ada2e5a77025c02881e6074f7876
title: Manage Localization for a Page Designer Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_localized_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_localized_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a8967c51520aeeed4bee73bce42605dd186446c4734fd1c7b83ebd5faca882
description: When you add a page in B2C Commerce Page Designer, create it in your base language, typically your default locale. Page Designer then adds a variation for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale as needed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Localization for a Page Designer Page

When you add a page in B2C Commerce Page Designer, create it in your base language, typically your default locale. Page Designer then adds a variation for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale as needed.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Watch the video to learn how to localize content in Page Designer.

Page Designer adds a page variation for each locale in the fallback hierarchy. For each variation, localize content at the component level, or leave the component as is to show the content according to the fallback hierarchy. For example, if the fallback hierarchy for Canadian French is fr\_CA > fr > default, creating a page in your default locale also creates page variations for fr\_CA and fr. On the fr\_CA page:

- If you provide localized Canadian French text or images for a component, that content appears on the Canadian French page.
- If you don't provide localized content for the component, the page uses the content from the next locale in the fallback hierarchy, which is the French (fr) page variation.
- If the component isn’t localized on the French page either, the page uses the content from the default locale.

When you initially configure a page, all locale page variations use the text from the locale in which you set up the page for the SEO and Localization fields in the Page Settings window. To use localized text for those fields, go to the locale page variation and enter the localized text. However, when you save your changes on either the **SEO** or **Localization** tab, you break the connection to the fallback text for all text on both tabs. There’s no **Revert to Fallback** option for SEO or Localization fields on locale page variations.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Pages**.
2. To open the visual editor and localize content, select the page ID.

## Localize Components and Page Visibility

Localize components for a locale, and show or hide the page for that locale.

1. From page edit mode, select the locale from the top dropdown menu.
    
    If you set the locale to default, the visual editor uses the preferred data locale configured in your user profile, which is sometimes different from the default locale for your storefront.
    
    The page banner shows the fallback hierarchy for the locale. When you hover over a component that isn’t localized, a pink box and a **Fallback** label appear around it. The **Fallback** label identifies the component as not localized, regardless of the box color.
2. Select the component that you want to localize. On the **Properties** tab in the component settings, change the text or images, and then click **Apply**. The localized component is now outlined in a blue box.
3. To delete the localized component and use content from the fallback hierarchy, select **Revert to Fallback** from the dropdown menu in the component settings.
    
    Reverting to Fallback permanently deletes the localized version of the component.
4. To hide or show the page for this locale:
    
    1. Select either **Visible for this locale** or **Page Settings** ![Icon that opens Page Settings window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_settings_icon.png).
    2. Set **Page Visible for this Locale** to **Visible** or **Hidden**.
    3. (Optional) Change the name or description for this locale.
    4. Click **Save**.
    
    By default, a page is visible for every supported locale.

#### See Also

- [Localize Content in Page Designer (Video)](https://salesforce.vidyard.com/watch/rUNxBuzePGa1cN2n6T385B)
- [Bulk Localization of Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5 "Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.")
- [Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5 "Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.")
- [Set Page Visibility and Targeting for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules.htm&release=264.0.0&type=5 "Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.")