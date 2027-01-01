---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3112111159b9bb06753ee547bea69ef3f314842b932cea785173e54a3a6947e6
title: Multilingual Sites Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 350c7bb8657e0e065fda17d3903c6bbda7ac00a88f824916568dba22743898cb
description: Site.com Studio lets you to create different language versions of your site. And because all languages are maintained within the site, you don't need to create and manage a separate site for each language.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Multilingual Sites Overview

Site.com Studio lets you to create different language versions of your site. And because all languages are maintained within the site, you don't need to create and manage a separate site for each language.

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

As a site administrator or designer, you can add and manage the languages that you want your site to support. After you add a language to the site, you'll notice the Site.com Studio language selector on the toolbar, which lets you and your team switch between languages when editing the content of a page. This makes content editing quick and easy because you never have to leave the page to change to another language.

![Site.com Studio language selector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_lang_selector.png)

Contributors, designers, and site administrators can each add language-specific content to a page using the language selector.

As a site administrator or designer, you can also export site content as an .xml file and send it to your translation service. After you receive the edited file, simply import it back into your site to populate each page with the translated content.

In turn, to let your site visitors choose their preferred language from those available when viewing the site, you can add a Language Selector page element to your pages. And in case any part of the site content isn't available in their chosen language, you can specify a fallback language to display instead.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example For example, if a site visitor chooses French (CA) from the language selector, but there is no content for that page in French (CA), content in the fallback language—say, French (FR)—is displayed instead.

- **[Create a Multilingual Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_create_site.htm&release=264.0.0&type=5)**  
    Creating a multilingual site is a multistep process. It involves defining the languages you want your site to support, adding translated content for each language, and letting your site visitors choose their preferred language.
- **[Setting the Default Language](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_default.htm&release=264.0.0&type=5)**  
    The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages.
- **[Adding Languages](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_add.htm&release=264.0.0&type=5)**  
    Add the languages you want your site to support.
- **[Setting Language Options](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_settings.htm&release=264.0.0&type=5)**  
    After you add site languages in the Languages view, you can define separate settings for each one.
- **[About Editing Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5)**  
    The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.
- **[Edit Language Content on the Page](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_editing.htm&release=264.0.0&type=5)**  
    The Site.com Studio language selector lets you switch between languages as you edit content on each page. Contributors, designers, and site administrators can each add language-specific content to a page using the language selector.
- **[Language-Aware Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_prop.htm&release=264.0.0&type=5)**  
    Several properties in the Properties pane are language aware, meaning they can store different values for each language.
- **[Exporting Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_export.htm&release=264.0.0&type=5)**  
    Export one or more site languages as an .xml file that you can send to your translation service.
- **[Importing Translated Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_import.htm&release=264.0.0&type=5)**  
    You can import a translated .xml file back into your site after your translation service has completed the translations.
- **[Adding a Language Selector Page Element](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_element.htm&release=264.0.0&type=5)**  
    The language selector lets your site visitors choose their preferred language when viewing a site.
- **[Deleting Languages](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_delete.htm&release=264.0.0&type=5)**  
    When you delete a language, the translated content is not actually deleted—it's just no longer available to your or your team. As soon as you add the language back to the site, you can access the translated content again.

#### See Also

- [Create a Multilingual Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_create_site.htm&release=264.0.0&type=5 "Creating a multilingual site is a multistep process. It involves defining the languages you want your site to support, adding translated content for each language, and letting your site visitors choose their preferred language.")
- [About Editing Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5 "The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.")