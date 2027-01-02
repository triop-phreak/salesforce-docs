---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2500bbe91a0cfaf4b43b0cb1c5e32236f62788d8cf493ef5437c01e6feef0e55
title: Set the Default Language on Your LWR Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/multilingual/multilingual-lwr-set-default-language.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-set-default-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ea19899c11441e37056260389194164f17dc0c02b72e63d75b67e5a21854a3
products:
  - Experiences
---

# Set the Default Language on Your LWR Site

When you create an LWR site, the default site language is English (US). If you want to change it to a different default language, update the default language as soon as possible after you create the site to avoid losing content.

When you change the default site language, you remove all content in your original default language. If there’s translated content on your site in the new default language, you remove that, too. So it’s best to minimize the amount of content that you add to your site in either language until after you update the default language.

1.  In the Settings panel in Experience Builder, select **Languages**.
2.  If you haven’t added your intended new default language to the site, add it now.
3.  From the actions menu for your intended new default site language, select **Set as default site language**. On enhanced LWR sites, if a site language is disabled in your Salesforce org, you can’t select that language as your default site language.

    **note:** If you plan to add Salesforce CMS content to your site, it’s important that the site and the CMS workspace have the same default language so that the content appears properly. If the default languages are different, translate the content in your CMS workspace into your default site language, then add the translated content to your site.

    ![Actions menu for a language on the Site Languages list on the Languages panel, highlighting Set as default site language](https://developer.salesforce.com/media/exp-cloud-lwr/multilingual_lwr_set_default_language.png)

4.  In the confirmation window, click **Change**.

**note:** If you did add content to your site in either language, and you want to preserve that content, export the translation before you change the default site language. The resulting .xlf file contains the content in both languages. The text in your original default language appears within the \<source> tags in the file. The text in your intended new default language appears within the \<target> tags in the file.

![xlf file showing default language (English) within the source tags and intended new default language (French) within the target tags](https://developer.salesforce.com/media/exp-cloud-lwr/multilingual_lwr_xlf_file.png)

You can’t import this file back to your site, but you can paste the text back into each relevant field in the component property editor panels in Experience Builder.

**See Also**  


-   [Add a Language to Your LWR Site](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-add-language.md)
-   [Export Content from Your LWR Site for Translation](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-export-content.md)
-   [*Salesforce Help*: Translating Salesforce CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_translations_overview.htm&type=5)

