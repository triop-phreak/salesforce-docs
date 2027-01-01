---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 814d6261c64f7eafa0c14ca5a9f45eec38d6879741dd612b4990d6790eb68210
title: Add a Translate Button to Feed Items in Experience Builder Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_chatter_translate.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_chatter_translate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f65f53c8d259c4b2cf7aa8137d2c57ac33fd14508584f5da28b3b3da991380b
description: A translation setting in Experience Builder puts a Translate with Google menu on every feed item. Translations are offered through a Google Cloud Translation API key that you provide.
products:
  - Experiences
release: "264"
---
# Add a Translate Button to Feed Items in Experience Builder Sites

A translation setting in Experience Builder puts a Translate with Google menu on every feed item. Translations are offered through a Google Cloud Translation API key that you provide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Experience Builder sites accessed through Lightning Experience, Salesforce Classic, and mobile devices, and is available in <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98224e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98224e67 ">To configure feed translations in a site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98224e67 ">
              <ul>
                <li>Is a System Administrator OR has the permission</li>

                <li>Manage Experiences OR Create and Set Up Experiences</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you configure translation, go to [https://cloud.google.com/translate](https://cloud.google.com/translate), and get your translation key.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Google Cloud Translation is a subscription service. For pricing information, see [https://cloud.google.com/translate/pricing](https://cloud.google.com/translate/pricing).

Take these steps to add a Google Cloud Translation API key to your site.

1. In Experience Builder, go to **Settings** | **Languages** and enter your Google Cloud Translation API key.
2. Click **Validate & Save Key**.
    
    This action checks the validity of your key, and, if valid, saves your setting.

After you verify and save your key, a **Translate with Google** menu appears on all feed items in your site. Feed items include posts, questions, polls, and their comments, answers, and replies.

- To translate the feed item into the default language, click **Translate with Google**.
    
    For site members, the default language comes from the locale that’s set on the user’s profile. For guest users, it comes from the locale that’s set in the user’s browser.
- To select a language, click the menu icon and select a language from the list.

These languages appear on the translation list.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Albanian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Arabic</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Armenian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Basque</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Bengali</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Bosnian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Bulgarian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Catalan</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Chinese Simplified</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Chinese Traditional</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Croatian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Czech</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Danish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Dutch</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">English</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Estonian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Finnish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">French</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Georgian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">German</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Greek</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Hebrew</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Hindi</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Hungarian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Icelandic</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Indonesian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Irish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Italian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Japanese</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Korean</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Latvian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Lithuanian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Luxembourgish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Macedonian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Malay</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Maltese</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Montenegrin</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Norwegian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Polish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Portuguese</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Romanian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Romansh</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Russian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Serbian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Slovak</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Slovenian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Spanish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Swedish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Tagalog</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Tamil</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Thai</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Turkish</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Ukrainian</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Urdu</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Vietnamese</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Welsh</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">—</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">—</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">—</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">—</td></tr></tbody></table>

After translation, **Translate with Google** switches to **View Original**, so it’s easy to switch back to the original language.