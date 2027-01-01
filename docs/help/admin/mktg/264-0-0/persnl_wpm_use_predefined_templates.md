---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 595f67e042e2b10f4e7020f84749aee2d5846a507474dd75c8dd8f1ea556abd7
title: Use Experience Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_wpm_use_predefined_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_use_predefined_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f165d4c426777f0d0d4fa412b29c151060bbfe0a6756ed45ba2fb1542a97000f
description: You can use custom experience templates to add your personalized content to the website, or replace existing content with personalized options. Experience templates offer the benefits of reuse and extensive styling flexibility, enabling you to customize a wide range of attributes efficiently. Experience templates also provide faster creation, support for personalization features like product recommendations, and greater stability, especially on complex pages.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Use Experience Templates

You can use custom experience templates to add your personalized content to the website, or replace existing content with personalized options. Experience templates offer the benefits of reuse and extensive styling flexibility, enabling you to customize a wide range of attributes efficiently. Experience templates also provide faster creation, support for personalization features like product recommendations, and greater stability, especially on complex pages.

To configure customized experience templates for use with Web Personalization Manager, see [Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template.htm&release=264.0.0&type=5 "An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.").

Use a Handlebars with JavaScript template to add interactions to personalized content, such as navigation controls for a product carousel. Preview the content and interactions on your website before publishing. See [How JavaScript and Lifecycle Hooks Work in Web Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_javascript.htm&release=264.0.0&type=5 "Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes.").

1. From the Personalization Experiences menu in Web Personalization Manager, select **New**.
2. Select Embedded Content, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To learn more about the Web Curation Agent experience or for assistance with setup, contact your account executive.
3. Select the button next to the personalization point that you want to base the personalization experience on.
    
    Web Personalization Manager displays only personalization points in the data space you've configured in the website's sitemap.
4. (Optional) To create a new personalization point, click **Create Personalization Point**.
    
    A window opens enabling you to create and configure a personalization point. After you finish creating the personalization point, you can then return to the selection window to choose it.
5. Click **Next**.
6. Select an experience template and click **Next**.
7. From the Location tab in the Editor panel, specify the page option where you want to display the personalized content.
    - To display the personalization experience on all website pages of the type you’re currently on, select **Current Page Type**.
        
        For example, selecting this option on a Product Detail Page type duplicates the experience on all product detail pages on the website.
    - To select pages based on a URL, select **Page URL** and specify a URL.
        
        Using wildcards, you can apply the personalization to multiple pages. For example, you can use a wildcard for the page name to apply the personalization to all pages in a specific path, such as https://mysite.com/product/\*.html.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
        
        Note When you select **Page URL**, personalization is applied before the page’s sitemap resolves. As a result, your personalization logic can’t use standard or custom contextual attributes, such as anchor ID or page type. Targeting rules that depend on these attributes aren’t evaluated. To use contextual attributes, select **Current Page Type** instead.
8. Under Display Method, select how you want to display the content.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d33797e156">display method</th>
                <th class="slds-cell-wrap" scope="col" id="d33797e159">action</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="display method" headers="d33797e156">Replace a Content Zone</td>
                <td class="slds-cell-wrap" data-label="action" headers="d33797e159">To replace the content zone, select a predefined zone from the Content Zone
                  dropdown, and replace it with the content defined in the experience
                  template.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="display method" headers="d33797e156">Use Content Zone Handler</td>
                <td class="slds-cell-wrap" data-label="action" headers="d33797e159">To use a content zone handler registered on your website, select the
                  required handler from the Content Zone Handler dropdown. <p>This option is
                    available only if your website uses a frontend framework and a content handler
                    has been registered for a component. For more information, see<a href="https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-personalization-modern-frontend-frameworks.html" target="_blank"> Integrate Personalization with Modern Frontend
                      Frameworks</a>.</p>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="display method" headers="d33797e156">Replace an Element</td>
                <td class="slds-cell-wrap" data-label="action" headers="d33797e159">To replace an element with personalized content from the experience
                  template, hover over the element that you want to select until it’s highlighted,
                  and click it.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="display method" headers="d33797e156">Add Before an Element</td>
                <td class="slds-cell-wrap" data-label="action" headers="d33797e159">To add personalized content from the experience template before a specific
                  element on the web page, hover over the element until it’s highlighted, and click
                  it.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="display method" headers="d33797e156">Add ‌After an Element</td>
                <td class="slds-cell-wrap" data-label="action" headers="d33797e159">To add personalized content from the experience template after a specific
                  element on the web page, hover over the element until it’s highlighted, and click
                  it.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="display method" headers="d33797e156">Add an Overlay </td>
                <td class="slds-cell-wrap" data-label="action" headers="d33797e159">An overlay is a layer of content that you place on top of existing content
                  to provide contextual recommendations. ‌From the When to Display dropdown, select
                  an option to add an overlying layer of content where you want to add the
                  recommendation defined in the experience template depending on user
                  interaction.<a name="persnl_wpm_use_predefined_templates__ul_uql_hgc_42c"><!-- --></a>
                  <ul id="persnl_wpm_use_predefined_templates__ul_uql_hgc_42c">
                    <li>Immediately—Displays an overlay as soon as personalized content is received. </li>

                    <li>Exit Intent—Displays an overlay when you move the cursor to the top of the
                      screen, indicating an intention to change tabs or close the browser. You can
                      set a delay value to schedule the overlay. </li>

                    <li>Element Click—Displays an overlay when you click a specific element on the
                      page. Click <strong class="uicontrol">Select Element</strong>, and select a targeted
                      element on the page to specify the element. </li>

                    <li>Scroll Percentage—Shows an overlay when you scroll the page. You can specify
                      a certain amount of scroll before the overlay appears. </li>

                  </ul>
                </td>
              </tr>
            </tbody></table>
9. After you select the display method, click **Content**.
10. From the Engagement Destination menu, select the type of engagement that you want to track. For more information, see [Track Personalization Engagement](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/track-personalization-engagement.html).
11. (Optional) Select a different experience template from the Selected Template list.
12. Click the **Preview Settings** tab.
    
    | preview option | action |
    | --- | --- |
    | Show Overlays | Enable this option if you want to display highlighted overlays around personalized content when previewing your personalization experience. |
    | Show All Personalization Experiences | Enable this option if you want to preview the current experience along with all the other personalization experiences created on the page. |
13. (Optional) Enter a different Individual ID if you want to preview the personalization experience from the perspective of a different user.
14. Click **Save**.

#### See Also

- [Manually Personalize Page Elements](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_manually_personalize_page_elements.htm&release=264.0.0&type=5 "The Web Personalization Manager enables you to modify HTML elements manually. Using the visual editor interface, you can select multiple elements on individual web pages, and modify attributes to provide personalized content to site visitors.")
- [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&release=264.0.0&type=5 "After creating personalized content, you can use the Web Personalization Manager to preview the content from the perspective of specific site visitors. The preview function helps ensure a consistent and engaging personalized experience before publishing.")