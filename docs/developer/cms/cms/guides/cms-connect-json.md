---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dccbb041a7ca47e2f776164534b82b0ed849055e8fb9598accb7a6490d12f3b
title: Add CMS Connect (JSON) Components to Your Site Pages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-json.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 130a2c2be3ec56079745429cfb30c2f2de3898890769a5491bbb1a6a366edf89
products:
  - Salesforce CMS
---
# Add CMS Connect (JSON) Components to Your Site Pages

After you set up connections to your JSON CMS content, display the content on your site pages just the way you want, using the property editor in Experience Builder to customize your component layout.

1.  In Setup, enter `Digital Experiences` in the Quick Find box, then select **All Sites**.
2.  Next to the site where you want to add CMS content, click **Builder**.
3.  Click ![Components icon](https://developer.salesforce.com/docs/media/components_icon.png) to open the Component panel.
4.  Drag a CMS Connect (JSON) component to where you want to display it on the page.
5.  In the component’s property editor, [configure component properties](https://help.salesforce.com/articleView?id=rss_cms_connect_json.htm).

## Example

Let’s say you want to display a list of blogs on your page.

![Content list display](https://developer.salesforce.com/docs/media/cms_content_list_runtime.png)

1.  In the property editor, select the CMS source you defined as a connection. Select a content list as your JSON content.

    ![JSON property editor part 1](https://developer.salesforce.com/docs/media/cms_json_component_prop_p1.png)

2.  Define the grid layout for your list.

    ![JSON property editor part 2](https://developer.salesforce.com/docs/media/cms_json_component_prop_p2.png)

3.  To configure the layout of each list item, enter JSON expressions in that section.

    ![JSON property editor part 3](https://developer.salesforce.com/docs/media/cms_json_component_prop_p3.png)

4.  Configure how you display each blog item, either through a site page or an external link.

    ![JSON property editor part 4](https://developer.salesforce.com/docs/media/cms_json_component_prop_p4.png)

After you save the settings, you see a preview of the content in the page area.

![JSON in Builder](https://developer.salesforce.com/docs/media/cms_json_design_time.png)

## Detail Page

Notice the Read More link for each item. After you publish your changes, you can click a link under a blog item in the series. When you click the link, you see an external page or a site page that’s created dynamically for each content item in your content list. To change the name or URL of this detail page, locate the page in Experience Builder in the Pages menu in the top toolbar, and modify its properties. For search engine optimization (SEO), detail page URLs are added to the sitemap files.

For each content type name, only one detail page is created. If you create more than one content list under the same content type name, you see the same detail page.

## See Also

- [Reuse Content with CMS Connect JSON](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-intro-json.md)
- [CMS Connect (JSON) Expressions](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-json-expressions.md)
- [CMS Connect Examples](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-examples.md)
