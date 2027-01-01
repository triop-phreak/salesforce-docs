---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b7b0d788bf0a2a73e26df514e36f971e973b5067b6eb0b56864ef12cca86dfc
title: Compare Salesforce Document Generation and Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_comparison_with_omnistudio_docgen_six.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_comparison_with_omnistudio_docgen_six.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52813b25e78073f199a23a393de5d03352f320e2fac7967f7194c2db9ad30837
description: Both document generation methods use the same Salesforce platform and licenses, and share several standard features.
products:
  - Salesforce Document Generation
release: "264"
---
# Compare Salesforce Document Generation and Omnistudio Document Generation

Both document generation methods use the same Salesforce platform and licenses, and share several standard features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Similarities Between Salesforce Document Generation and Omnistudio Document Generation

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4527e74">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4527e77">Similarity</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e74 ">Digital Experience Access</td>

            <td data-label="Similarity" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e77 ">Both don’t support Guest Users.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e74 ">Document Generation and Processing</td>

            <td data-label="Similarity" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e77 ">
              <ul>
                <li>Uses the same batch document generation mechanism.</li>

                <li>Processes documents server-side through the Document Generation Process.</li>

                <li>Follows the same throttling and file size limits. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&amp;type=5&amp;language=en_US" target="_blank">Salesforce Document Generation Hourly and Daily Org
                    Limits</a>.</li>

                <li>Supports Document Generation Omniscripts using templates created in either mode.</li>

                <li>Allows templates created in either mode to be used in Salesforce Contracts and
                  Experience Cloud Community.</li>

                <li>Works with <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&amp;type=5&amp;language=en_US" target="_blank">Standard Omnistudio Content and Runtime</a>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e74 ">Template and Data Model</td>

            <td data-label="Similarity" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e77 ">
              <ul>
                <li>Shares the same document template data model.</li>

                <li>Applies the same Document Settings configuration.</li>

                <li>Supports .docx and .pptx template formats.</li>

                <li>Supports Microsoft 365 template types with a Salesforce Contracts license.</li>

                <li>Doesn't support web template formats.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e74 ">Tokens and Data Handling</td>

            <td data-label="Similarity" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e77 ">
              <ul>
                <li>Uses the same set of document tokens, including variable, conditional, and repeat
                  tokens.</li>

                <li>Supports rich text, images, and hyperlink tokens.</li>

                <li>Utilizes Data Mappers for data extraction and transformation.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Differences Between Salesforce Document Generation and Omnistudio Document Generation

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:38.88888888888889%">
          <col style="width:38.88888888888889%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4527e203">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4527e206">Salesforce Document Generation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4527e209">Omnistudio Document Generation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Client-Side Support</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">Not Supported</td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Custom Class</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">Not Supported</td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Custom Fonts</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">Supported</td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Dynamic Image</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">Supported</td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">Supported</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Omniscripts</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">
              <p>Supported</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&amp;type=5&amp;language=en_US" target="_blank">Single Doc Core - DOCX Serverside (LWC)</a></p>
            </td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">
              <p>Supported </p>
              <p>Client-side:<a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_client_side_document_generation_omniscript_394281.htm&amp;type=5&amp;language=en_US" target="_blank"> ​​fndSingleDocxLwc</a>, <a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_docgenerationsample_fndmultidocxlwc_omniscript_394703.htm&amp;type=5&amp;language=en_US" target="_blank">fndMultiDocxLwc</a>, and <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singleweblwc_omniscript__389090.htm&amp;type=5&amp;language=en_US" target="_blank">singleWebLwc</a>
              </p>
              <p style="margin-bottom:0;">Server-side: ​​<a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_omniscript_391850.htm&amp;type=5&amp;language=en_US" target="_blank">fndSingleDocxServersideLwc</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Template Designer</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">
              <p>Supported</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_design_document_templates_in_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Design Document Template designer</a> doesn’t require an
                Omnistudio package.</p>
            </td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">
              <p>Supported</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio Document Template Designer</a> requires an
                Omnistudio package.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e203 ">Context Service</td>

            <td data-label="Salesforce Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e206 ">Supported</td>

            <td data-label="Omnistudio Document Generation" class="slds-cell-wrap" style="vertical-align:top;" headers="d4527e209 ">Not Supported</td>

          </tr>
        </tbody>
      </table>