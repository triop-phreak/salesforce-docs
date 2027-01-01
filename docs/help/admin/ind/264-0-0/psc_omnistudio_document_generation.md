---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71ca705dd784a0023d5415512e14993d6334dc3ba124e8e8ab5697399d3a0b15
title: Create Custom Documents with Omnistudio Document Generation in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_omnistudio_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_omnistudio_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b2756eb0f7ca18816a97a0e30d491b0036562fd252bc89fea6954dcc8777089
description: Create reports, certificates, letters, and other official documents for constituents from Omnistudio templates.
products:
  - Public Sector
release: "264"
---
# Create Custom Documents with Omnistudio Document Generation in Public Sector

Create reports, certificates, letters, and other official documents for constituents from Omnistudio templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100044e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100044e61 ">To set up Omnistudio Document Generation:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100044e61 ">Doc Gen Designer</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100044e61 ">To use Omnistudio Document Generation:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100044e61 ">Docgen Designer Standard User</td>

        </tr>
      </tbody>
    </table>

Public agencies generate all kinds of documents for constituents: inspection reports, permit certificates, letters of compliance or infractions, and other official communications such as court date reminders and changes to program qualifications or eligibility status.

With Omnistudio Document Generation (formerly Foundation Document Generation) you can generate these custom documents quickly, accurately, and consistently. Omnistudio Document Generation merges content from text-based files, such as Microsoft Word and PowerPoint files, with data from any standard or custom object to produce custom .docx, .pptx, and .pdf files. Templates define the structure, content, and format of the generated documents, and allow you to use data tokens, conditional logic, and tabulation to build complex, customized content. Templates can even accept JSON data from Salesforce or external data sources to include in documents. Omnistudio documents can be generated using client-side or server-side processing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

- Generate documents up to 200 MB using server-side document generation. For hourly and daily org limits, see [Document generation org limits](https://help.salesforce.com/s/articleView?language=en_US&id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&type=5).
- With Public Sector Foundation - Advanced, high-file-size document generation is limited to 50 documents per hour. A high-file-size document is a .pdf, .docx, or .pptx file between 10 MB and 200 MB.

#### See Also

- [Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_overview_389381.htm&language=en_US)
- [Client-Side and Server-Side Omnistudio Document Generation Compared](https://help.salesforce.com/s/articleView?id=ind.doc_gen_client_side_server_side_docgen_compared_392343.htm&language=en_US)