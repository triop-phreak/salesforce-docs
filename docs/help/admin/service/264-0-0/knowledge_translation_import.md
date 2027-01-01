---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f0b0bf18148c17129c33beb6c26ebc4d1550c18575d316b16c2cc57885a551
title: Import Translated Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_translation_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_translation_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c92a9f28da0a196f10551f414012d05b7ec901beb5c3adfa40982e1417a79f74
description: If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Import Article Translations feature in Setup. You can only import articles that have been exported from the same Salesforce organization. For example, you can't export articles from your test or sandbox organization and import them into your production organization.
products:
  - Service Cloud
release: "264"
---
# Import Translated Articles

If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Import Article Translations feature in Setup. You can only import articles that have been exported from the same Salesforce organization. For example, you can't export articles from your test or sandbox organization and import them into your production organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153842e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153842e58 ">To export articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153842e58 ">
              <p>Manage Salesforce Knowledge</p>
              <p>AND</p>
              <p>Manage Articles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage
                Knowledge Article Import/Export</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153842e58 ">To view articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153842e58 ">Read on the article type</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153842e58 ">To create articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153842e58 ">Read and Create on the article type</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Import Article Translations in the Quick Find box, then select **Import Article Translations**.
2. Choose how Salesforce handles translations after they're imported.
    
     
    | Option | Description |
    | --- | --- |
    | Review imported translations on the Article Management tab before publishing | Add imported translations to a queue from which support reps can review them. |
    | Publish translations immediately on import | Publish imported translations without reviews. |
3. Select the language of the articles you're importing.
4. If you chose to have articles reviewed before publishing, select to send the files to a user or a queue.
5. Click **Browse**, choose the translation .zip file to upload, and click **Open**.
    
    You must place all the translation files (meaning, those exported from Salesforce and translated by your vendor) in a folder whose name is the same as the language code. For example, put French articles in an fr folder. Zip up this folder to create your import file.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
    
    Important To import translated articles successfully, verify that the file structure and their extensions match the file structure and extensions of files exported from Salesforce Knowledge for translation. For example, if the target language is French, the file structure begins as follows:
    
    ```
    import.properties
     -fr
      --articletypearticlename_kav
       ---articlename.csv
       ---[Article collateral, html, images, etc.]
    ```
6. Click **Import Now**.
    
    If you have more translated articles to upload, repeat steps four through six.
7. Click **Finish**.

An email notification is sent to you when your import finishes. You can view the status of your import from Setup by entering Article Imports and Exports in the Quick Find box, then selecting **Article Imports and Exports**.

#### See Also

- [Article and Translation Import and Export Status](https://help.salesforce.com/s/articleView?id=service.knowledge_article_importer_05status.htm&release=264.0.0&type=5 "You can monitor the status of your article imports and exports.")
- [Export Articles for Translation](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_export.htm&release=264.0.0&type=5 "If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Export Articles for Translation feature in Setup.")
- [Support a Multilingual Knowledge Base](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_multilingual.htm&release=264.0.0&type=5 "Reach a global audience by offering your knowledge base in multiple languages.")
- [Support Knowledge Articles in Multiple Languages](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_overview.htm&release=264.0.0&type=5 "Reach a wider audience by providing knowledge articles in any Salesforce-supported languages. Translate articles in-house or work with a localization vendor.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")