---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3cf575f40ca718d3953f3cd156808ab671f6c4c27c135e7e47bf08006fef3af
title: About Editing Language Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_picker.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de5c3da0c7d6d72bbf6755e696c27cb88ad78dac49c9aa4201072b601c8f766
description: The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# About Editing Language Content

The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

After you add a language to your site, the Site.com Studio language selector appears on the toolbar. It lets you switch between languages as you edit content on each page. For example, if you add French and Spanish to your site, the language selector displays French, Spanish, and English (US).

![Site.com Studio language selector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_lang_selector.png)

Content blocks display icons to let you know whether content for the selected language has been replaced.

- A warning icon (![Warning triangle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_yellowtriangle.png)) indicates that the text that has not yet been replaced.
- A globe icon (![Blue language globe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_langglobe.png)) indicates that the content has been replaced.

In addition, several page elements have [language aware properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_prop.htm&release=264.0.0&type=5 "Several properties in the Properties pane are language aware, meaning they can store different values for each language."), meaning they can store different values for each language. These properties are indicated in the Properties pane by a globe icon (![Blue language globe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_langglobe.png)).

You can add content for each site language one of two ways:

- [Edit the page content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_editing.htm&release=264.0.0&type=5 "The Site.com Studio language selector lets you switch between languages as you edit content on each page. Contributors, designers, and site administrators can each add language-specific content to a page using the language selector.") for each language directly using the Site.com Studio language selector.
- [Export the content for translation](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_export.htm&release=264.0.0&type=5 "Export one or more site languages as an .xml file that you can send to your translation service.") and then [import the translated content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_import.htm&release=264.0.0&type=5 "You can import a translated .xml file back into your site after your translation service has completed the translations.") back into the site.

## Language Display Order

After you add language-specific content to your site, content on the page is displayed in the following order, depending on which language content is available:

1. Selected language
2. Fallback language
3. Default language

For example, if you delete the French contents of a content block, and Spanish is the fallback language, the Spanish content is displayed rather than the default language content. In turn, if you delete the Spanish content, then the default language content is displayed.

## Language–Aware Page Elements

The following page elements support translated content:

- Content Block
- Custom Code
- Data Element
- Form
- Input Fields
- Image
- Language Selector

#### See Also

- [Language-Aware Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_prop.htm&release=264.0.0&type=5 "Several properties in the Properties pane are language aware, meaning they can store different values for each language.")