---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b311f704af02ea391cad26dfd96aca2d2b54772023ac16a02cd3d10036883f3
title: Client-Side and Server-Side Document Generation in CLM Compared
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 594cac0e65565bdfebdf45c0897a6d5dd639ee2dc34282a880a73b85203418a6
description: Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. A table summarizes the factors to consider.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Client-Side and Server-Side Document Generation in CLM Compared

Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. A table summarizes the factors to consider.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Server-Side document generation is only supported in customer orgs and it isn't enabled by default. To enable this feature, see [Enable Server-Side Document Generation Setting for the Salesforce Industries Package](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9736e37">
            <p style="margin-bottom:0;">Client-Side</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9736e42">
            <p style="margin-bottom:0;">Server-Side</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Best for synchronous use cases that generate documents within a process
              flow.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Best for asynchronous use cases that include a polling
              mechanism.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Best for documents with less than 200 quote lines, contract lines, rate
              sheet lines, and so on.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Best for documents with lots of token processing, heavy tabulation, or
              more than 200 line items.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Best for lightweight documents that don't overload web browser
              resources.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Best for generating large batches of documents.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Best for on-demand generation and point solutions.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Best for trigger-based document generation, such as generating documents
              based on a Case status change.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Supports default, extended, and custom fonts. For more information,
              <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_client_side_document_generation_in_clm_373540.htm&amp;release=264.0.0&amp;type=5" title="Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages.">Fonts for Client-Side Document Generation in CLM</a>.
            </p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;" id="v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073__uuid-fbc34bc3-2b86-edba-dcd9-3df3370d19ed_para-idm263262576133618"><a name="v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073__uuid-fbc34bc3-2b86-edba-dcd9-3df3370d19ed_para-idm263262576133618"><!-- --></a>Supports only specific default fonts. For more information, <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_server_side_document_generation.htm&amp;release=264.0.0&amp;type=5" title="Server-Side document generation supports a specific set of fonts for Document Templates. Custom fonts aren't supported.">Fonts for Server-Side Document Generation</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Includes multi-language support.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Doesn't include multi-language support.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Supports web, DOCX, and PPTX templates.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Supports DOCX and PPTX templates.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e37 ">
            <p style="margin-bottom:0;">Supports Customer Community Plus, Customer Community, and Partner
              Community users to generate documents using client-side Omniscripts. For more
              information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clm_omniscripts_overview_386598.htm&amp;release=264.0.0&amp;type=5" title="By using Vlocity Omniscripts, you can streamline your setup and workflow.">CLM Omniscripts Overview</a>.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e42 ">
            <p style="margin-bottom:0;">Supports Customer Community Plus, Customer Community, and Partner
              Community users to generate documents using the singleDocxServersideLwc
              server-side Omniscript. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates using server-side generation. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document. There’s no preview. The resulting document is attached to the object for which it's generated.">Using the docGenerationSample/singleDocxServersideLwc Omniscript</a>.</p>
          </td>
        </tr>
      </tbody>
    </table>

These limits apply for Client-Side and Server-Side document generation:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9736e172">
            <p style="margin-bottom:0;">Client-Side</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9736e177">
            <p style="margin-bottom:0;">Server-Side</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e172 ">
            <p style="margin-bottom:0;">Content Version daily limit: The generated documents are stored in
              Salesforce Content. Each org type has a daily limit (per 24 hours) on how many
              .docx and .pdf documents can be generated and stored. For more information,
              see <a href="https://help.salesforce.com/s/articleview?id=000334861&amp;type=1" target="_blank">Content Version Limit</a>.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e177 ">
            <p style="margin-bottom:0;">Content Version daily limit: The generated documents are stored in
              Salesforce Content. Each org type has a daily limit (per 24 hours) on how many
              .docx and .pdf documents can be generated and stored. For more information,
              see <a href="https://help.salesforce.com/s/articleview?id=000334861&amp;type=1" target="_blank">Content Version Limit</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e172 ">
            <p style="margin-bottom:0;">File Storage limit: The org’s file storage limit is calculated by a base
              allocation. It’s based on your Salesforce org edition plus a per-user
              allocation multiplied by the number of standard licensed users in the
              organization. For more information, see <a href="https://help.salesforce.com/s/articleview?id=experience.files_storage.htm&amp;type=5" target="_blank">File Storage Limit</a>.</p>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e177 ">
            <p style="margin-bottom:0;">File Storage limit: The org’s file storage limit is calculated by a base
              allocation. It’s based on your Salesforce org edition plus a per-user
              allocation multiplied by the number of standard licensed users in the
              organization. For more information, see <a href="https://help.salesforce.com/s/articleview?id=experience.files_storage.htm&amp;type=5" target="_blank">File Storage Limit</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Client-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e172 ">
            <p>Size limit: The size limit for client-side generated documents is 10 MB, while guest users can only generate documents up to 2 MB starting Winter '22 release. For earlier releases, the size limit is 2
              MB.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <p>For document reconciliation, the size-limit is 4 MB.</p>
                </div>
              </div>
            </div>
          </td>
          <td data-label="Server-Side" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e177 ">
            <p style="margin-bottom:0;">Size limit: The size limit of server-side generated documents is 2 MB.
              You can submit up to 1000 requests per hour, per org.</p>
          </td>
        </tr>
      </tbody>
    </table>