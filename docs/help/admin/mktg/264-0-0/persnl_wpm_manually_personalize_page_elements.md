---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 066955282dc468c680629461797a605609a9ca7f40d0162f8d4d9ea76e08cc2c
title: Manually Personalize Page Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_wpm_manually_personalize_page_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_manually_personalize_page_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38b9cc8476ac6a595a3fd4afb3a97115a5d097f5e8918556e7219483f195d9f
description: The Web Personalization Manager enables you to modify HTML elements manually. Using the visual editor interface, you can select multiple elements on individual web pages, and modify attributes to provide personalized content to site visitors.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Manually Personalize Page Elements

The Web Personalization Manager enables you to modify HTML elements manually. Using the visual editor interface, you can select multiple elements on individual web pages, and modify attributes to provide personalized content to site visitors.

1. From the Personalization Experiences menu in Web Personalization Manager, select **New**.
2. Select Embedded Content, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To learn more about the Web Curation Agent experience or for assistance with setup, contact your account executive.
3. Select the button next to the personalization point that you want to base the personalization experience on.
    
    Web Personalization Manager displays only personalization points in the data space you've configured in the website's sitemap.
4. (Optional) To create a new personalization point, click **Create Personalization Point**.
    
    A window opens enabling you to create and configure a personalization point. After you finish creating the personalization point, you can then return to the selection window to choose it.
5. Click **Next**.
6. Click **Select and Modify Existing Elements** and click **Next**.
7. From the Location tab in the Editor panel, specify the page option where you want to display the personalized content.
    - To display the personalization experience on all website pages of the type you’re currently on, select **Current Page Type**.
        
        For example, selecting this option on a Product Detail Page type duplicates the experience on all product detail pages on the website.
    - To select pages based on a URL, select **Page URL** and specify a URL.
        
        Using wildcards, you can apply the personalization to multiple pages. For example, you can use a wildcard for the page name to apply the personalization to all pages in a specific path, such as https://mysite.com/product/\*.html.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
        
        Note When you select **Page URL**, personalization is applied before the page’s sitemap resolves. As a result, your personalization logic can’t use standard or custom contextual attributes, such as anchor ID or page type. Targeting rules that depend on these attributes aren’t evaluated. To use contextual attributes, select **Current Page Type** instead.
8. Under Page Element Selection, click **Select Element**.
9. On the element selection page, hover over the element that you want to use, wait until it’s highlighted, and then click it.
10. (Optional) To select the top-level element that includes the currently selected element, click **Select Parent**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_tip.png)
    
    Tip You can use the Page Element field to add the CSS code for the elements or make changes to existing ones.
11. To add more elements, click **Add Element**.
12. After you finish adding elements, click the Content tab.
13. Select the type of engagement that you want to track from the Engagement Destination menu. For more information, see [Track Personalization Engagement](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/track-personalization-engagement.html).
14. For each element you choose, select the personalized content attribute that you want to display.
    
    ![The image shows the list of element attributes that you can use to replace each of the targeted elements' properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_wpm_manually_select_attribute.png)
15. Click the Preview Settings tab.
    
    | preview option | action |
    | --- | --- |
    | Show Overlays | Enable this option if you want to display highlighted overlays around personalized content when previewing your personalization experience. |
    | Show All Personalization Experiences | Enable this option if you want to preview the current experience along with all the other personalization experiences created on the page. |
16. (Optional) Enter a different Individual ID if you want to preview the personalization experience from the perspective of a different user.
17. Click **Save**.

#### See Also

- [Use Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_use_predefined_templates.htm&release=264.0.0&type=5 "You can use custom experience templates to add your personalized content to the website, or replace existing content with personalized options. Experience templates offer the benefits of reuse and extensive styling flexibility, enabling you to customize a wide range of attributes efficiently. Experience templates also provide faster creation, support for personalization features like product recommendations, and greater stability, especially on complex pages.")
- [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&release=264.0.0&type=5 "After creating personalized content, you can use the Web Personalization Manager to preview the content from the perspective of specific site visitors. The preview function helps ensure a consistent and engaging personalized experience before publishing.")