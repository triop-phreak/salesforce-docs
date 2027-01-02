---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0b38b95c3566be7105d5221fd244086c79bd7a7eea61642c8b4b788f5538d4b
title: Delete a Language from Your LWR Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/multilingual/multilingual-lwr-delete-language.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-delete-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11bde63c3e15a6b958d4703803378e9fef28d56262374c60dc2e6e81b1db7bd8
products:
  - Experiences
---

# Delete a Language from Your LWR Site

You can delete a language that you added to your LWR site.

1.  In the Settings panel in Experience Builder, select **Languages**.

2.  In the Site Languages list, select **Delete site language** from the actions menu for the language that you want to delete. You can also delete a site language in the Edit site languages window.

3.  Move the language from the Site Languages list to the Available Languages list, and save your change.


When you delete a site language, you also delete its translated content and listing in the language selectors in Experience Builder and on your site. To preserve the translated content, export the content before you delete the language.

When you delete a site language that’s designated as the fallback language for another translation on your site, the fallback for that translation switches to your default site language. You can change the fallback to a different site language.

**See Also**  


-   [Add a Language to Your LWR Site](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-add-language.md)
-   [Export Content from Your LWR Site for Translation](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-export-content.md)

