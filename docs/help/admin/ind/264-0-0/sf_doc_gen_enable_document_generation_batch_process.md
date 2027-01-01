---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fc77178d5c24beff5808d3c57b2bd09afd84e7570939e651855b1dd53f10499
title: Enable Salesforce Document Generation Batch Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_doc_gen_enable_document_generation_batch_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_enable_document_generation_batch_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 429609d0c185d3c319bc4c1d8649fce95f7a60c36c9630b48519760bc0b0c7ac
description: Before you can start using document generation batch processing, you must enable Document Batch Generation from Document Generation Settings.
products:
  - Salesforce Doc Gen
release: "264"
---
# Enable Salesforce Document Generation Batch Process

Before you can start using document generation batch processing, you must enable Document Batch Generation from Document Generation Settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">REQUIRED EDITIONS</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Professional</strong>, and <strong class="uicontrol">Developer Editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">USER
              PERMISSIONS NEEDED</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To enable document generation batch
              process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DocGen Designer permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note The document generation batch process runs under the user who enabled the [server-side](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&type=5&language=en_US) and document generation batch process settings. This means that after the batch process completes, the Last Modified By field updates to the user who configured these settings, and the generated file is attached to a record under the same user. This user should have the permission to insert the generated documents in the org.

1. From Setup, in the Quick Find box, enter document generation, and then select **Document Generation Settings**.
2. To enable batch document generation, click the arrow corresponding to the document generation setting, and then select **Edit**.
3. Turn on the **Enable Batch Document Generation** setting.
4. In **Batch Docgen Percent Limit Per Hour,** enter a value.
    
    This field is for backwards compatibility only. You can ignore it if you're using the most recent version of document generation.
5. Click **Continue**.
    
    The batch document generation is enabled.