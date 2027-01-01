---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0e8530ec19da0abcc20cbfeec0f239fa94cecee0f0074d2a545321e0c3225e
title: Translate Service Documents in Document Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_document_builder_translate.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_document_builder_translate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8953fcafa7b5588432d16580936b3a1d0460c3069434154905e0066a467f68a
description: With Document Builder, translate service documents into any language supported by the Salesforce platform. Specify different languages for different records to translate the document to the preferred language of individual customers.
products:
  - Field Service
release: "264"
---
# Translate Service Documents in Document Builder

With Document Builder, translate service documents into any language supported by the Salesforce platform. Specify different languages for different records to translate the document to the preferred language of individual customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50919e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50919e72 ">To create service documents with Document Builder: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50919e72 ">Field Service Document Builder Dispatcher, Field Service Document Builder Mobile, OR
              Field Service Document Builder Standard permission sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Translation Workbench in the Quick Find box, and then select **Translation Language Settings**.
2. Enable Translation Workbench
3. To add a language, select **Add**.
4. Select the languages you want to support for each user from the dropdown list and identify which users you want to be able to translate using those languages.
5. From the Object Manager in Setup, select **Work Order**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Languages are set on work orders only. All service appointments under a work order are translated into the same language.
6. In the Page Layouts section, add the Service Report Language field. The languages you chose in Translation Workbench are shown in the Service Report Language field’s dropdown list.
7. When generating a service document with Document Builder, select your preferred language from the Service Report Language field.

To test service document translation, generate a service document from the work order or a child service appointment. When you preview the PDF, the service document is translated into the language you selected.

#### See Also

- [Generate Service Document PDFs on the Desktop Site](https://help.salesforce.com/s/articleView?id=service.fs_generate_pdfs_desktop.htm&release=264.0.0&type=5 "With Document Builder, you can generate PDFs from the desktop site and mobile app. This topic walks you through the process for the desktop site.")
- [Generate Service Document PDFs on the Mobile App](https://help.salesforce.com/s/articleView?id=service.fs_generate_pdfs_mobile.htm&release=264.0.0&type=5 "With Document Builder, you can generate PDFs from the desktop site and mobile app. This topic walks you through the process for the Field Service mobile app.")