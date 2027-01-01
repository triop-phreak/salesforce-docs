---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9d5cdaedc5159aae10090a062c1952c90e08aebbe67314cd36e739bf66daa06
title: Set the Default Language for Your Aura Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_multilingual_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e615f45e465664c4a8bc20676a3b0d6e6fde5692df3a7606d011d334bfa09a3d
description: The default language is the language that’s used in a site before a user has selected another language. By default, the default language is set to English (US).
products:
  - Experiences
release: "264"
---
# Set the Default Language for Your Aura Site

The default language is the language that’s used in a site before a user has selected another language. By default, the default language is set to English (US).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9698e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9698e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9698e79 ">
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

Before you add any language content to your site, you must set the site’s default language. A site’s default language isn’t the same as the default language setting in your Salesforce org. This behavior is deliberate. Let’s say you have multiple sites and want a different default language for each. At the same time, you want your org default language to be consistent. With a separate default language for your org, it’s easy to set things up this way.

1. In Experience Builder, click **![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_settings.png)** | **Languages**.
2. Select a language from the Default Site Language list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note If you plan to add Salesforce CMS content to your site, it’s important that the site and the CMS workspace have the same default language so that the content appears properly. If the default languages are different, translate the content in your CMS workspace into your default site language, then add the translated content to your site.
3. Optionally, click **Edit display label**, and change the way the selected language label appears. For example, you can use this opportunity to translate the language’s display label.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important If you decide to change a site’s default language after you add translated content, do so in this order:

1. Export site content.
2. Change the default language.
3. Import the exported file.

Changing the default language can overwrite existing translations. So you export first to preserve your original default language and your translations. After you change the default, you can import translations to restore them.

Here’s how it works. Let’s say you make English the default language and add French as a site language. After you add the translated French content, you decide to change the default site language to French. To preserve your original default language and existing translations, you must first export. Then, select French as the default site language, and import content back into the site.

#### See Also

- [Add Languages to Your Aura Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_add.htm&release=264.0.0&type=5 "Add the languages that you want your site to support.")
- [Set Language Options](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_settings.htm&release=264.0.0&type=5 "After you add Experience Builder sites languages, you can define separate settings for each language.")
- [Translate Salesforce CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_translations_overview.htm&type=5&language=en_US)