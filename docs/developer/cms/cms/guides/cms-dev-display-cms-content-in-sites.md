---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2970ca0933d9969afec530a1e7ac6da32d349dc7e1b9b710e7d3a78cb88ab84
title: Display CMS Content in Experience Builder Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-display-cms-content-in-sites.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-sites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19d06ab59116f96d4e123ad5566482375d63d19836298cc20fad72f072f961aa
products:
  - Salesforce CMS
---
# Display CMS Content in Experience Builder Sites

Add Salesforce CMS content to your Experience Builder sites, and then display it by:

- Using standard components for your Aura sites
- Using data binding with components in LWR sites
- Creating custom Lightning web components backed by CMS data

To add Salesforce CMS content to your Experience Builder site, in your CMS workspace, add your site as a channel.

For Aura sites, you can use standard CMS components to display CMS content on your site page. Choose the component that matches your use case, select your content, and then use the component’s layout properties to choose your preferred layout. See [Display Salesforce CMS Content in Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_aura_cms_content.htm&type=5) in Salesforce Help. For detailed examples of the CMS components and how to map your content to the fields for various layouts, see [Use Layouts to Unleash the Power of CMS](https://developer.salesforce.com/blogs/2019/11/use-layouts-to-unleash-the-power-of-cms) (Salesforce Blog).

To display your content in LWR sites, use data binding. Choose a component that supports data binding, select your content source, and adjust any settings that you need. See [Display Salesforce CMS Content in Your LWR Site](https://help.salesforce.com/s/articleView?id=sf.exp_cloud_build_lwr_cms_content.htm&type=5) in Salesforce Help.

You can also add published CMS content to Experience Builder sites using custom Lightning web components. To configure your content for a custom Lightning web component, specify `type="ContentReference"` for the component property type in the `.js-meta.xml` file. You can also configure your component to filter for a specific content type. For example, to display only published images, specify `filter="cms_image"`, as shown in this example.

```xml
<property type="ContentReference" name="contentId" label="Content ID" filter="cms_image"/>
```

![ContentReference Lightning web component in .js-meta.xml file.](https://developer.salesforce.com/docs/media/cms_dev_content_reference_component_jsmeta.png)

Add the custom component to the page, and choose your content source to add images, documents, news articles, and more to your site. For more information about using Lightning web components with Experience Builder sites, see [Configure a Component for Experience Builder](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_config_for_community_builder) in the _Lightning Web Components Developer Guide_.
