---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2fed680888d1e7bb211a471d832c32396d6b62dc8e29cdacc336e77be09b11b
title: Generate a Table of Contents Dynamically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_toc_for_docgen_0.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_toc_for_docgen_0.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be9b9b65a383583f3d274aeea79fd7666c11b8441a5518c0707d95b5cc4cd0fd
description: Synchronize heading titles and page numbers automatically within generated DOCX and PDF files. Use a dynamic Table of Contents (ToC) to maintain the navigation structure in documents where pagination fluctuates based on data injection, conditional clauses, or variable text.
products:
  - Salesforce Document Generation
release: "264"
---
# Generate a Table of Contents Dynamically

Synchronize heading titles and page numbers automatically within generated DOCX and PDF files. Use a dynamic Table of Contents (ToC) to maintain the navigation structure in documents where pagination fluctuates based on data injection, conditional clauses, or variable text.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3812e81">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3812e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d3812e81 ">To create a template:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d3812e84 ">
              <p>DocGen Designer permission set</p>
              <p>AND</p>
              <p>Microsoft 365 Word User permission
                set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Microsoft 365 Word Designer permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Keep these considerations in mind while generating ToC’s for your specific document use case.

- Dynamic ToC updates support documents up to 25 MB. Larger files can cause performance degradation or support limitations.
- Server-side watermarks used with a dynamic ToC include only simple text. They don't support rich text, images, or hyperlinks.
- ToC behavior depends on the generation process type and the final format of the document:
    - Generate (DOCX)—refreshes on download. Users should accept the Microsoft Word update prompt to see changes.
    - Generate & convert (DOCX & PDF)—fully automated. Page numbers update immediately in both formats.
    - Convert or Merge—Not supported for dynamic ToC updates.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_tip.png)

Tip To ensure optimal performance when generating a PDF with a dynamic table of contents, set the keep intermediate parameter in the Document Generation Process (DGP) record to false. Setting this to false ensures that intermediate DOCX/PPTX files are deleted, storing only the output PDF file, resulting in faster document generation.

To update a table of contents, the isTocUpdateRequired flag should to true on the Document Generation Process (DGP) record. Use one of these options to set the flag.

- Contract Type configuration for Salesforce Contracts: For Contract lifecycle Management (CLM) implementations, use the [Contract Type Config Settings](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_type_config_settings.htm&type=5&language=en_US) to set the **Is ToC Update Required** configuration to true. This setting globally manages the inclusion of a dynamic ToC for specific contract types.
- Omniscript for Salesforce Document Generation: Map an element value to the ToC update flag within the [SetGenerationServiceInputParams](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&type=5&language=en_US) parameter to see the updated ToC during the generation lifecycle.
- Apex or Flow for Salesforce Document Generation: Turn on the ToC at the code level for custom or automated processes. When you use Apex to create DGP records, explicitly set the ToC update required boolean field to true. This helps the server to recognize and process ToC requirements for non-interactive or batch generation.