---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6baa5254bf9c2dc96366ddd2b71b86a4190260a1344be870ab87263559cd5b3b
title: Translate Topics Names and Descriptions for Experience Cloud Sites with International Audiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_translate_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_translate_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c6707540d20e1c77ea5ba47844b1c523c8a149eee1a8a26e98fe6414f8470cf
description: Use the Translation Workbench to translate topic names and descriptions in international Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# Translate Topics Names and Descriptions for Experience Cloud Sites with International Audiences

Use the Translation Workbench to translate topic names and descriptions in international Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7961e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e73 ">To translate topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e73 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Be designated as a
                translator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Translate in the Quick Find box, then select **Translate**.
2. Select the language you’re translating into.
3. Select **Managed Topic** for the Setup Component.
4. For Aspect, select **Field Label** for the topic name, and **Description** for the topic description.
5. In the Experience Name column, expand a site to see its primary topic names.
6. To enter language-specific names for topics, double-click in the Topic Name Translation column. For descriptions, double-click in the Topic Description Translation column.
    
    Consider the following when you’re using the Translation Workbench:
    
    - There’s no Metadata API support for translated topic names or descriptions.
    - While topic name uniqueness is guaranteed in English, the translator must ensure the uniqueness of topic names in the translated language.
    - Modifying topic names from Experience Workspaces or Experience Management only changes the English site. All translated topic name and description changes must be made using the Translation Workbench.
    - If a translated topic name is entered when the site is in English mode, the translated name can appear twice in the translated site.
    - When topics names are translated with the Translation Workbench, hashtags in the translated sites also change. For example, #help shows as #aiuto in Italian. If the site member then reverts to English from Italian, clicking the #aiuto hashtag gives an error message rather than showing the topic detail page of #help.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note To automatically add the translated version of a topic to translated articles, the translated topics and articles must already be uploaded in the system. Otherwise, the translated article is tagged with the English topic.