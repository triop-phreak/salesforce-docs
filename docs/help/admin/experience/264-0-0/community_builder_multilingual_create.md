---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a394cd53a322d78609438fd4f4e4939a3bd30d754b50488e586877d02490ffd2
title: Create a Multilingual Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_multilingual_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de80c59f7d5529ec6389e97225234f83183bc1bac1dcb5ab4721f01018ea2bcd
description: Creating a multilingual site involves a few main steps. Define the languages that you want your site to support. Add translated content for each language. And enable site visitors to choose their preferred language.
products:
  - Experiences
release: "264"
---
# Create a Multilingual Site

Creating a multilingual site involves a few main steps. Define the languages that you want your site to support. Add translated content for each language. And enable site visitors to choose their preferred language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Experience Builder sites accessed through Lightning Experience, Salesforce Classic, and mobile devices, and is available in <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50405e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50405e67 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50405e67 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50405e67 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50405e67 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here’s an overview of the steps to take to create a multilingual site.

1. [Set the default language](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_default.htm&release=264.0.0&type=5 "The default language is the language that’s used in a site before a user has selected another language. By default, the default language is set to English (US).") for your site. It’s important to set the default language before you add translated content to your site.
2. [Add languages](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_add.htm&release=264.0.0&type=5 "Add the languages that you want your site to support.") to the site.
3. [Set options](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_settings.htm&release=264.0.0&type=5 "After you add Experience Builder sites languages, you can define separate settings for each language.") for each language, such as the display label and fallback language.
4. [Export and prepare the content](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_export.htm&release=264.0.0&type=5 "Export and prepare Experience Builder site content as one or multiple .xml files. Prepare the files for translation by creating nodes for specific languages. Then send the file to your translation service."), and send it for translation. Alternatively, you can [translate content directly on the page](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_editing_about.htm&release=264.0.0&type=5 "Experience Builder provides its own language menu that you can use to switch between languages as you edit content on each page. Switch languages and provide spot translations, like fixing a typo. You can also use this method for full page translations instead of exporting and importing site content.") in Experience Builder.
5. [Import the translated content](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_import.htm&release=264.0.0&type=5 "After your translation service has completed the translations, import the translated .xml file into your Experience Builder site.").
6. Add a [Language Selector](https://help.salesforce.com/s/articleView?id=experience.rss_language_picker.htm&release=264.0.0&type=5 "Add the Language Selector component to multilingual sites so guest users can select their preferred language on public site pages.") component to your site pages, so unauthenticated users can choose their preferred language.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip Consider offering users a way to get instant translations of feed items. (Feed items include posts, questions, polls, and their comments, answers, and replies.) For more information, see [Add a Translate Button to Feed Items in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_translate.htm&release=264.0.0&type=5 "A translation setting in Experience Builder puts a Translate with Google menu on every feed item. Translations are offered through a Google Cloud Translation API key that you provide.").

#### See Also

- [Best Practices and Considerations for Multilingual Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_best_practices.htm&release=264.0.0&type=5 "Keep these practices and considerations in mind when you’re setting up a multilingual site.")