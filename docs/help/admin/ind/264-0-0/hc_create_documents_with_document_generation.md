---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85ac025de05bfe2532e1999a5558dcc83e2d9f5414ff61b9a8d6eaa274f24ee
title: Document Generation in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_create_documents_with_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_create_documents_with_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9035e205089c8a0312ab7da2b75895d52ef460c5db6b7ddcffaf5ead384d51c5
description: With Document Generation, you can generate intake forms, contracts, reports, non-disclosure agreements, and more.
products:
  - Health
release: "264"
---
# Document Generation in Health Cloud

With Document Generation, you can generate intake forms, contracts, reports, non-disclosure agreements, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Document Generation for Industries Add On.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79130e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">To use document generation:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">DocGen Designer </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">To use runtime:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">DocGen Runtime</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">To use runtime in a customer community:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">DocGen Runtime CC</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">To use Omnistudio:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">Omnistudio User</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">To administer Omnistudio:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79130e58 ">Omnistudio Admin</td>

        </tr>
      </tbody>
    </table>

Salesforce Industries Document Generation enables users to create documents from predefined, customized templates. It merges text-based files, such as Microsoft® Word or PowerPoint®, with other data sources to create a range of customized documents, including contracts, proposals, quotes, and reports. The available output formats include .docx, .pptx, and .pdf.

To use Document Generation with Health Cloud, follow the post-install steps for Omnistudio and create the permission sets for document generation. For details, see [Post-Install Steps for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_install_steps_for_foundation_document_generation__389397.htm&language=en_US).