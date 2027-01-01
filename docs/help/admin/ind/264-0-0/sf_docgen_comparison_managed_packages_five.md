---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85c92fee4f3645d2de0ec03d07c29bba28f08ddaff9c9e3d89a11599ec32b6f3
title: Compare Salesforce Document Generation with Managed Package Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_comparison_managed_packages_five.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_comparison_managed_packages_five.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b691cbf3aaa9c876e24ee9f9ee9b40e582f3914a4fc5e70ee6d52a1ac2b4a97c
description: Salesforce Document Generation refers to a core-supported feature that eliminates the need for managed packages. Use the Design Document Template feature in Salesforce, for designing and generating documents from templates in Microsoft Word, and Microsoft PowerPoint formats without a managed package. To use the template designer, you must have the DocGen Designer PSL.
products:
  - Salesforce Document Generation
release: "264"
---
# Compare Salesforce Document Generation with Managed Package Document Generation

Salesforce Document Generation refers to a core-supported feature that eliminates the need for managed packages. Use the Design Document Template feature in Salesforce, for designing and generating documents from templates in Microsoft Word, and Microsoft PowerPoint formats without a managed package. To use the template designer, you must have the DocGen Designer PSL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Managed Package document generation, on the other hand, refers to document generation capabilities within managed packages such as Omnistudio, Industries Communications, Media, Energy & Utilities (CME), Insurance (INS), and Vlocity Government (PS). This often involves using features like the Vlocity Document Template Designer, and Omnistudio Document Template Designer. These packages may have their own licensing requirements, such as DocGen licenses within the Omnistudio package. Managed packages like Omnistudio can be used with Omniscripts, Integration Procedures, and custom fonts for document generation. Hybrid client-side document generation is supported in managed packages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.181818181818183%">
        <col style="width:27.27272727272727%">
        <col style="width:27.27272727272727%">
        <col style="width:27.27272727272727%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2567e76">Aspect</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2567e79">Salesforce Document Generation (Standard)</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2567e82">Omnistudio Document Generation with Omnistudio Managed Package</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2567e85">Vlocity Document Generation with CME, INS Managed Package</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Licensing</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Requires DocGen licenses, available as part of Revenue Events Starter Pack, Revenue
            Cloud Advanced, Salesforce Contracts and Revenue Cloud Billing SKUs.</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">
            <p>Omnistudio Document Generation requires DocGen licenses plus Omnistudio licenses, bundled
              with Industry Cloud, Revenue Cloud Advanced, or Revenue Cloud Billing.</p>
            <p style="margin-bottom:0;">* The $0 Revenue Events Starter Pack doesn’t include Omnistudio licenses.</p>
          </td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Requires licenses tied to the specific package. Vlocity Document Generation requires
            the respective Industry Cloud license such as CME, or INS.</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Template Designer</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Uses <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_design_document_templates_in_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Design Document Template within Salesforce</a>.</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Uses package-specific designer <a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio Document Template Designer</a>.</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Uses package-specific designer <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_template_designer_380167.htm&amp;type=5&amp;language=en_US" target="_blank">Vlocity Document Template Designer</a></td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Package Dependency</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Works with or without Omnistudio.</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Depends on installation and licensing of the specific managed package.</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Depends on installation and licensing of the specific managed package.</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Data Mappers</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Needs Data Mappers for token replacement.</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Omnistudio standard or Omnistudio for managed package is required to use Omni Data
            Mappers for token replacement during document generation.</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Managed package is required to use Omni Data Mappers for token replacement during
            document generation.</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Migration (org to org)</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">
            <p>Supported for .docx, and .pptx templates. </p>
            <p style="margin-bottom:0;">Templates created using Microsoft 365
              template type are supported for migration starting Spring ‘26.</p>
          </td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported for .docx, and .pptx templates</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported for .docx, and .pptx templates</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Single Point Request (SPR) Server-Side Document Generation </td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Batch Server-Side Document Generation </td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Client-Side Document Generation</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Not supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported through Omniscript</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported through Omniscript</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Context Service</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Not Supported</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Not Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Custom fonts</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">
            <p>Supported. </p>
            <p style="margin-bottom:0;">Larger font file sizes are supported, but ZIP files aren't. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Salesforce Document Generation Hourly and Daily
                  Org Limits</u></a></p>
          </td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">
            <p>Supported. </p>
            <p style="margin-bottom:0;">Font file sizes are supported up to 5 MB. ZIP files are
              supported.</p>
          </td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">
            <p>Supported. </p>
            <p style="margin-bottom:0;">Font file sizes are supported up to 5 MB. ZIP files are
              supported.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Integration with Salesforce Contracts</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">
            <p>Supported.</p>
            <p style="margin-bottom:0;">Natively integrated with Salesforce Contracts.</p>
          </td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">
            <p>Supported. </p>
            <p style="margin-bottom:0;">Compatible with Salesforce Contracts but requires specific configuration
              to enable this integration.</p>
          </td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Not Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Microsoft 365 Word</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Supported with Microsoft 365 Word PSL (included as part of Salesforce Contracts
            license).</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported with Microsoft 365 Word PSL (included as part of Salesforce Contracts
            license).</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Not Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Output File Size Limits</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">
            <ul>
              <li>10 MB per PDF applies without these licenses. </li>

              <li>Up to 200 MB per single PDF, DOCX, or PPTX file with Revenue Cloud Advanced or
                Revenue Events Starter licenses.</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Salesforce Document Generation Hourly and Daily
                  Org Limits</u></a></p>
          </td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">
            <p>10 MB per PDF output file. </p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_limitations_with_document_generation_two.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Limitations in Omnistudio Document
                  Generation</u></a>.</p>
          </td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">10 MB per PDF output</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Omniscripts</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">
            <p>Supported only if Omnistudio licenses are available in the org</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&amp;type=5&amp;language=en_US" target="_blank"><u>DOCX Serverside (LWC) Omniscript</u></a></p>
          </td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">
            <p>Supported</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_omniscript_391850.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio Server-Side Document Generation
                  Omniscript</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_client_side_document_generation_omniscript_394281.htm&amp;type=5&amp;language=en_US" target="_blank">Single Client-Side Document</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_docgenerationsample_fndmultidocxlwc_omniscript_394703.htm&amp;type=5&amp;language=en_US" target="_blank">Multiple Client-Side Documents</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_docgenerationsample_fndmultipdfconvertlwc_omniscript__394874.htm&amp;type=5&amp;language=en_US" target="_blank">Client-Side Documents into PDF Files</a></li>

            </ul>
          </td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Integration Procedures (IPs)</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Not supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported<a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_integration_procedures_392033.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio Server-Side Document Generation Integration
              Procedures</a></td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Digital Experience Users (CC, CC+, and PC)</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">
            <p>Supported</p>
            <p style="margin-bottom:0;">You can use DocGen in communities with a base platform community license.
              The DocGen community license is optional and enables Context Service support. OmniScripts
              run in communities only when the org includes an Omnistudio community license.</p>
          </td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">
            <p>Supported</p>
            <p style="margin-bottom:0;">To use DocGen and OmniStudio features in communities, make sure that the
              add-on SKU, such as the Health Cloud Community SKU, includes both the DocGen community
              license and the Omnistudio community license.</p>
          </td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Dynamic Images</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Supported</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">Guest User</td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Not Supported</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Not Supported</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e76 ">
            <p style="margin-bottom:0;">Template Type Supported</p>
          </td>

          <td data-label="Salesforce Document Generation (Standard)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e79 ">Docx, PPTx, PDF and Microsoft 365 (requires Microsoft 365 Word PSL included as part of
            Salesforce Contracts license).</td>

          <td data-label="Omnistudio Document Generation with Omnistudio Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e82 ">Docx, PPTx, PDF and Microsoft 365 (requires Microsoft 365 Word PSL included as part of
            Salesforce Contracts license).</td>

          <td data-label="Vlocity Document Generation with CME, INS Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d2567e85 ">Docx, PPTx, PDF</td>

        </tr>
      </tbody>
    </table>