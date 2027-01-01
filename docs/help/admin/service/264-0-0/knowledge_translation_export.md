---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08152717ddb135a6d97d569d409eee440035e5f463025c5206f0f4ff445326a0
title: Export Articles for Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_translation_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_translation_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24d20e5f9360d715e640f78c4f13b2e71573c53acf020744603e2d4449af9f4c
description: If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Export Articles for Translation feature in Setup.
products:
  - Service Cloud
release: "264"
---
# Export Articles for Translation

If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Export Articles for Translation feature in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113613e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113613e58 ">To export articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113613e58 ">
              <p>Manage Salesforce Knowledge</p>
              <p>AND</p>
              <p>Manage Articles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage
                Knowledge Article Import/Export</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113613e58 ">To view articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113613e58 ">Read on the article type</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113613e58 ">To create articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113613e58 ">Read and Create on the article type</td>

          </tr>
        </tbody>
      </table>

Place the articles to be translated in a translation queue. To enable the article export feature, create one or more queues; authors and reviewers select the queue when they submit an article for translation. Make sure that they know which queue to choose for which language.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note You can have up to 50 exports in 24 hours and a maximum of 15 pending exports (exports that have not entered a final state such as Completed, Failed, or Canceled).

1. Create a [translation queue](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_multilingual.htm&release=264.0.0&type=5 "Reach a global audience by offering your knowledge base in multiple languages.") with articles for translation.
2. On the Article Management tab, select the articles you want to translate, and click **Submit for Translation**.
3. In the dialog box, indicate which languages to translate the articles into and assign the translations to their corresponding language translation queue.
4. From Setup, enter Export Articles for Translation in the Quick Find box, then select **Export Articles for Translation**.
5. Select the queue that contains the articles you're exporting.
6. Select either:
    - **All articles** to export every article in the queue.
    - **Updated articles** to only export articles that have been modified or added.
7. Click **Continue**.
8. Select the source and target language pairs you want to export. Salesforce creates a separate .zip file for every article type in each language pair. You must retain the .zip file structure for a successful import.
9. To have the files reviewed or published after being translated, select a user or a queue.
10. Select the file character encoding.
    
    - ISO-8859-1 (General US & Western European, ISO-LATIN-1)
    - Unicode
    - Unicode (UTF-8) _default_
    - Japanese (Windows)
    - Japanese (Shift\_JIIS)
    - Chinese National Standard (GB18030)
    - Chinese Simplified (GB2312)
    - Chinese Traditional (Big5)
    - Korean
    - Unicode (UTF-16, Big Endian)
11. Select the delimiter for the .csv files. The delimiter is the separator for columns when the file is converted to table form. Your options are tab (default) or comma.
12. Click **Export Now**.

You’re notified by email when your export is complete. You can also check the status of your export by viewing the Article Import and Export Queue. From Setup, enter Article Imports and Exports in the Quick Find box, then select **Article Imports and Exports**.

Unzip the exported files, but retain the file structure for a successful import.

#### See Also

- [Import Translated Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_import.htm&release=264.0.0&type=5 "If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Import Article Translations feature in Setup. You can only import articles that have been exported from the same Salesforce organization. For example, you can't export articles from your test or sandbox organization and import them into your production organization.")
- [Support a Multilingual Knowledge Base](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_multilingual.htm&release=264.0.0&type=5 "Reach a global audience by offering your knowledge base in multiple languages.")
- [Support Knowledge Articles in Multiple Languages](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_overview.htm&release=264.0.0&type=5 "Reach a wider audience by providing knowledge articles in any Salesforce-supported languages. Translate articles in-house or work with a localization vendor.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")