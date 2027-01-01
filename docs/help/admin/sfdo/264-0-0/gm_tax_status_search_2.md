---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4171e555715995f1c5201cffc2923b865ae7b14d2a57cd8aac66047317996f30
title: Tax Status Search Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_tax_status_search_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_tax_status_search_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a17a000c2a5d74e335ffc01a466373f3b47a84d5fb059a309eca22144b1000f
description: Understand what raw JSON data is received from Candid Premier (formerly known as GuideStar) when a grantmaker searches for an organization’s tax information from the Verification Items tab.
products:
  - Nonprofit
release: "264"
---
# Tax Status Search Glossary

Understand what raw JSON data is received from Candid Premier (formerly known as GuideStar) when a grantmaker searches for an organization’s tax information from the Verification Items tab.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5550e40">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5550e43">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="section-header">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d5550e40 d5550e43 "><strong>Top-Level Response Fields</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">HTTP response status code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The container object holding all nonprofit profile data, organized into five
              sections: summary, programs, financials, operations, and charitycheck.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">errors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">List of errors encountered.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Diagnostic message for response status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">took</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Time taken for the request to process.</td>

          </tr>
          <tr class="section-header">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d5550e40 d5550e43 "><strong>Summary Data</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">address_line_1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization address street name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">address_line_2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization address suite or apartment number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address entry in summary.addresses. Usually an office of an organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.address_line_1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address line 1.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.address_line_2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address line 2.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.address_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address type.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.city</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address city.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address country.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.postal_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address postal code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">addresses.state</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address state.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">affiliation_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A single digit code designating the type of organization (Central, Intermediate,
              or Independent) if there’s no group exemption or (Central, Intermediate, Independent,
              or Subordinate) if there’s a group exemption.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">affiliation_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Description of what the affiliation code means.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">also_known_as</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Comma-separated string of names associated with the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">city</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization address city.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contact_email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Primary contact email.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contact_fax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Primary contact fax number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contact_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Primary contact name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contact_phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Primary contact phone number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contact_title</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Primary contact title.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">county</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization address county.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">deductibility_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The deductibility code signifies whether contributions made to an organization
              are deductible.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">deductibility_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Deductibility code description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">demographics_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Description of demographics status that can be shown to a funder or
              donor.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">demographics_status_nonprofit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Description of demographics status that can be shown to a nonprofit.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">donation_page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Link to the donation page of the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">donation_to_ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">EIN that should be used for charitable donations.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">donation_to_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization name that should be used for charitable donations.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Employee Identification Number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization fax number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">feedback_responses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Specific feedback response questions answered by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">first_on_bmf_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">First time organization appeared on the BMF.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fiscal_year_end</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">When the fiscal year ends for the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fiscal_year_start</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">When the fiscal year begins for the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">forms_1023_1024</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Application for the organization to gain tax-exempt status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">govt_registered_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Legal organization name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">gs_financial_trends_analysis_pdf</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL of API call to the FTA PDF API endpoint to download the organization's
              financial trends analysis PDF.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">gs_pro_pdf</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL of API call to the Pro PDF API endpoint to download the organization's
              profile PDF.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">gs_profile_update_level</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Guidestar.org organization profile seal of transparency level.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">gs_profile_update_level_logo</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL to Guidestar.org seal image.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">gs_public_report</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Guidestar.org organization profile URL.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">is_national_hq</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Whether this organization is the national headquarters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">is_non_bmf_org</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Is the organization not on the BMF.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">keywords</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Keywords added by the organization to their profile.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">last_on_bmf_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Last time an organization appeared on the BMF.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">latitude</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Latitude of the center of the zip code of an organization's mailing
              address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">letters_of_determination</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS letter of determination information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">letters_of_dissolution</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS letter of dissolution information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">logo_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization logo URL.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">longitude</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Longitude of the center of the zip code of an organization's mailing
              address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">mission</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization mission statement.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">naics_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">North American Industry Classification System (NAICS) information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">naics_code.naics_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NAICS code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">naics_code.naics_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NAICS code description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">National Taxonomy of Exempt Entities (NTEE) Code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_codes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">National Taxonomy of Exempt Entities (NTEE) code information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_codes.ntee_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NTEE code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_codes.primary_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NTEE primary code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_codes.primary_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NTEE primary description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_codes.sub_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NTEE subcode.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ntee_codes.sub_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">NTEE subcode description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">org_collect_feedback</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Has this organization filled the 'How we listen' section of their
              profile.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">org_feedback_example</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Response to 'How is your organization collecting feedback?'</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">org_learn_more</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Did the organization indicate that they had an interest in learning more about
              feedback practices.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">org_quiz_interest</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Did the organization indicate that they had an interest in taking GuideStar's
              feedback quiz.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">other_documents</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A document the organization uploaded to GuideStar.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pcs_codes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The Philanthropy Classification System (PCS) is Candid's taxonomy, describing the
              work of grantmakers, recipient organizations, and the philanthropic transactions
              between those entities.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pcs_codes.pcs_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">PCS code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pcs_codes.pcs_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">PCS code description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pcs_codes.pcs_facet</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">PCS facet name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pcs_codes.pcs_parent_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">PCS parent code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pcs_codes.pcs_parent_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">PCS parent code description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">photos</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Images uploaded by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">platinum_evaluation_documents</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">External evaluations that support your organization's progress or
              results.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">platinum_evaluation_documents.document_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Name of evaluation document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">platinum_evaluation_documents.document_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL of evaluation document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">platinum_evaluation_documents.document_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Year of evaluation document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Contains the last change datetimes for several key data values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.dei_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to organization demographics information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.fundraising_contact_email_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to fundraising contact email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.org_website_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to organization website address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.payment_address_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to payment address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.primary_address_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to primary address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.primary_contact_email_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to primary contact email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_data_change_dates.seal_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Datetime of last update to organization seal level.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_sdg_codes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">UN sustainable development goals associated with the organization's
              profile.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_sdg_codes.description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">UN sustainable development goal description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">profile_sdg_codes.id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">UN sustainable development goal number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ruling_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Year that organization started operating as a non-profit.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">sdg</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">UN sustainable development goals.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">sdg.description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">UN sustainable development goal description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">sdg.id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">UN sustainable development goal number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">sic_codes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Standard Industrial Classification (SIC) information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">sic_codes.sic_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">SIC code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">sic_codes.sic_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">SIC code description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">social_media_urls</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A social media URL related to the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">state</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization address state.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">subsection_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Subsection Codes are the codes shown under section 501(c) of the Internal Revenue
              Code of 1986, which define the category under which an organization may be
              exempt.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">subsection_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Description of organization subsection code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">telephone_numbers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Telephone number associated with the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">telephone_numbers.telephone_number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Telephone number entered by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">telephone_numbers.telephone_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Description of telephone number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">videos</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Video information added by organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">website_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization website URL.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">year_founded</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Year that an organization was founded.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">zip</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization address zip code.</td>

          </tr>
          <tr class="section-header">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d5550e40 d5550e43 "><strong>Programs Data</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">charting_impact_answers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">General question and answer pair that’s used to describe organizational
              impact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">charting_impact_answers.answer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Answer text.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">charting_impact_answers.question</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Question text.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">platinum_metrics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Program metrics entered by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Information about an organization's program as entered by the
              organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs.areas_served</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Geographic area served by the program.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs.budget</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Program budget in dollars.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs.description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Program description.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs.name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Program name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs.target_population</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">First target population that the program is targeting.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">programs.target_population2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The second target population that the program is targeting.</td>

          </tr>
          <tr class="section-header">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d5550e40 d5550e43 "><strong>Financials Data</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">accounting_ratios</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Financial ratios that are calculated from the organization's Form 990
              data.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">accounting_ratios.fringe_rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The cost of employee benefits divided by the wages paid to employees. Calculated
              by using the formula: Pensions plus Benefits plus Payroll Tax Totals divided by
              Current Compensation plus Total Wages.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">accounting_ratios.liquidity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The ratio of an organization's capacity to repay its current liabilities through
              cash and cash equivalents. Calculated by using the Quick Ratio: (Cash + Savings +
              Short Term Investments + Accounts Receivable) / Total Liabilities.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">accounting_ratios.months_of_cash</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A measurement of how long an organization can operate using cash and cash
              reserves at current expense levels. Calculated using the formula: Cash plus Savings
              divided by Total Expenses minus Depreciation divided by 12 months.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">accounting_ratios.net_gain_loss</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The amount of net gain or net loss.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">accounting_ratios.year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The fiscal year.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">annual_reports</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Annual reports uploaded by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">f990_financials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS Form 990 financials.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">f990ez_financials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS Form 990-EZ financials.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_documents</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS 990 document, possibly uploaded by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_documents.form990_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">File name document uploaded as.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_documents.form990_source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Source of document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_documents.form990_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL to access this document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_documents.form990_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Year file pertains to.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_statements</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Audited financial statements uploaded by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_statements.auditing_company</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The company that audited the financials.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_statements.doc_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The name of the uploaded document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_statements.document_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The URL of the document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_statements.fiscal_year_end</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">When the fiscal year ends.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">financial_trends_analysis</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Financial Trends Analysis for 990 filers.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">forms_990T</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS Form 990-T documents.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Current, or most recent, fiscal year (FY) financial information. Because this
              information could come from multiple 990 form types, many of the fields are
              normalized.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.assets_total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total monetary amount of assets, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.cash_and_equivalent_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Cash and equivalent assets, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.data_source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Source of current financial information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_accounting</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Accounting expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_administration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Administration expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_advertising_promotion</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Advertising expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_fundraising</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Fundraising expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_gifts_grants_paid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Gifts and grants paid expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_info_technology</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IT expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_insurance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Insurance expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_interest</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Interest expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_investment_management</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Investment management expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_legal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Legal expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_operating_admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Admin operating expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_pension_plan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Pension plan expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_professional_fees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Professional fees expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_professional_fundraising</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Professional fundraising expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_program_services</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Program services expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_publications</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Publication expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expense_salaries_employee_benefits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Salary and other employee benefit expense, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.expenses_total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.fiscal_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The FY as a number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.form_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The IRS 990 form type the data in this object is based off of.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.investments_bonds</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Bond investments gain/loss, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.investments_other</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Other investments gain/loss, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.investments_stock</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Stock investment gain/loss, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.investments_us_government</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">U.S. bond investment gain/loss, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.land_buildings_equipment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Land, buildings, equipment end of year value, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.months_of_cash</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A measurement of how long an organization can operate using cash and cash
              reserves at current expense levels. Calculated using the formula: Cash plus Savings
              divided by Total Expenses minus Depreciation divided by 12 months.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.net_fixed_assets_LBE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Land, buildings, and equipment fixed assets, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.net_gain_loss</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Net gain/loss this FY, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.notes_payable_mortgages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Mortgages and notes payable to unrelated 3rd parties, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.other_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Other assets end of year value, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.period_begin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Start date of the FY that this current financial object covers.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.period_end</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">End date of the fiscal year that this current financial object covers.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_contributions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Contributions revenue, that is donations, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_govt_grants</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Government grants revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_investments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Investments revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_other</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Other revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_program_services</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Program services revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_sales</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Sales revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.revenue_special_events</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Special events revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.total_expense_disbursements</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Disbursement expenses, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.total_liabilities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total monetary value of liabilities, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.total_revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total revenue, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_year_financials.unrestricted_net_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Unrestricted net assets, in USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">IRS Form 990-PF financials.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.adjusted_net_income</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Adjusted net income.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.cash_equivalent_investible_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Cash non-interest-bearing Fair Market Value plus Savings and temporary cash
              investments Fair Market Value.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.contributions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Contributions not included in 8a.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.expense_accounting</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Accounting fees.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.expense_interest</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Interest expenses.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.expense_legal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Legal fees.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.expense_pension_plans</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Pension plans, employee benefits expenses.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.expense_professional_fees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Other professional fees.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.expense_publications</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Printing and publications expenses.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.income_total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total revenue — Current Year.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.investments_bonds</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Investments in corporate bonds.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.investments_other</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Other investments.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.investments_stocks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Investments in corporate stock.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.investments_us_state_govt</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Investments in U.S. and state government obligations.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.land_buildings_equipment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Land, buildings, and equipment: basis.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.net_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total assets Fair Market Value minus Total liabilities Book Value.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.net_investment_income</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Net investment income.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.other_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Other assets.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.period_begin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Tax year begins date.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.period_end</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Tax year end date.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.total_assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total assets.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.total_expenses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total functional expenses.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.total_liabilities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total liabilities.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pf990_financials.total_operating_expenses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Total operating and administrative expenses.</td>

          </tr>
          <tr class="section-header">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d5550e40 d5550e43 "><strong>Operations Data</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">blog_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL of organization blog.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_chair_affiliation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The company board chairperson is associated with.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_chair_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Name of the board chairperson.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_chair_term_end</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">End year of board chair term.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_chair_term_start</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Start year of board chair term.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_co_chair_affiliation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Company board co-chairperson is associated with.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_co_chair_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Name of board co-chairperson.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_co_chair_term_end</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">End year of board co-chair term.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_co_chair_term_start</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Start year of board co-chair term.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_leadership_practices</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Question and answer pairs about the organization's board leadership
              practices.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_leadership_practices.answer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Answer text.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_leadership_practices.question</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Question text.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_of_directors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Board of directors members.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_of_directors.company</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The company the board member works for.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">board_of_directors.name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The board member's first and last name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">co_leader_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization co-leader name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">co_leader_profile</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization co-leader profile.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contractors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Independent contractors paid more than $100,000 reported on Form 990.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contractors.address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The contractor's address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contractors.compensation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The contractor's compensation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contractors.name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The contractor's name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">contractors.service_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The type of service the contractor provided.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">demographics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">DEI demographics data for the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">employees_greater_than_100K</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Number of employees that are paid at least $100k.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fundraising_contact_email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Email address of primary fundraising contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fundraising_contact_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Name of primary fundraising contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fundraising_contact_phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Phone number of primary fundraising contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">fundraising_contact_title</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Title of primary fundraising contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">highest_paid_employees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The five highest-paid employees (other than officers/directors) reported on Form
              990.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">leader_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization leader name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">leader_profile</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization leader profile.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">no_of_employees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Number of employees of the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">no_of_volunteers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Number of volunteers at an organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Officers, directors, and key employees reported on Form 990.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.compensation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The salary for the staff member's position.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.hours</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Hours spent on their position.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The board member's first and last name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.other_compensation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Benefits provided by the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.related_compensation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Salary from other related organizations.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.title</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The board member's title.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">officers_directors_key_employees.type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The type of positions they have.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_details_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The year details in operations are from.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">preparer_firm_address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Tax preparation firm address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">preparer_firm_ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Tax preparation firm EIN.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">preparer_firm_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Tax preparation firm name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">preparer_firm_phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Tax preparation firm phone number.</td>

          </tr>
          <tr class="section-header">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d5550e40 d5550e43 "><strong>Charity Check Data</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">address_line1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Address of the organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">address_line2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Additional address information.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">adv_ruling_month</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This is the month on an advanced ruling recognizing the organization's exempt
              status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">adv_ruling_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This is the year on an advanced ruling recognizing the organization's exempt
              status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bmf_church_message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A message indicating that although the organization isn’t on the IRS BMF, their
              filing requirement code shows that they’re a church or religious organization and are
              therefore not required to appear on the IRS BMF to establish their status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bmf_ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">EIN (Employer Identification Number) as it appears in the Business Master
              File.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bmf_organization_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization name as it appears in the Business Master File.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bmf_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">If the organization appears in the Business Master File.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bmf_subsection</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Subsection code as it appears in the Business Master File. This code identifies
              the type of tax-exempt organization and is often used to determine if contributions to
              them are tax deductible.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bulletin_number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">If the organization was listed in an Internal Revenue Bulletin, the bulletin
              number is listed here.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">bulletin_url</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">URL link to the IRB.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">charity_check_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The date the Charity Check report was last modified.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">city</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">City of the organization's address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">effective_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Effective date of the IRB.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Employer Identification Number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">exempt_status_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The EO Status Code defines the type of exemption held by the
              organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">filing_req_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This indicates the primary return(s) the organization is required to
              file.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">foundation_509a_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Non-private foundation status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">foundation_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organizations can select IRS foundation codes to describe their organization
              type.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">foundation_code_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Textual description of the foundation code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">foundation_type_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organizations can select IRS foundation codes to describe their organization
              type.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">foundation_type_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Textual description of the foundation code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">group_exemption</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This is a 4-digit IRS-internal number assigned to parent organizations holding
              group exemption letters. Subordinate organizations in group exemptions inherit the
              Pub78 status of the parent organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">irb_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The date of the GuideStar IRB last modification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">irs_bmf_pub78_conflict</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Indicates whether the Business Master File and Publication 78 data are reporting
              the organization differently regarding its classification as a private
              foundation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_bmf</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Date of the most recent IRS Business Master File.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_irb</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Date of the most recent Internal Revenue Bulletin.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">most_recent_pub78</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Date of most recent Publication 78.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ofac_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Indicates whether this organization has been listed by OFAC on the Specially
              Designated National (SDN) List, also known as the Terrorist Watch List.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A unique number identifying organizations and organizational entities.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_info_last_modified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The date the organization's information was last updated.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The public name recognized by the IRS.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_name_aka</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization name "Also Known As".</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_types</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization types and deductibility information as it appears in Publication
              78.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_types.deductibility_limitation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">In general, an individual who itemizes deductions may deduct contributions to
              most charitable organizations up to 50% of their gross income. Individuals generally
              may deduct charitable contributions to other organizations up to 30% of their adjusted
              gross income. These limitations and organizational status are indicated.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_types.deductibility_status_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Deductibility Status Codes.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">organization_types.organization_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Type of organization and use of contribution as it appears in the Publication
              78.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">parent_organizations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Parent organizations associated with this organization under a group
              exemption.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">parent_organizations.ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">EIN of parent organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">parent_organizations.group_exemption</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This is a four-digit internal number assigned to parent organizations holding
              group exemption letters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">parent_organizations.organization_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Name of Parent Organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_church_message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">A message indicating that although the organization isn’t on the Pub78, their
              filing requirement code shows that they’re a religious organization and are therefore
              not required to appear on the Pub78 to establish their status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_city</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">City of the organization as it appears in the Publication 78 data.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_ein</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">EIN (Employer Identification Number) as it appears in the Publication 78
              data.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_indicator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Indicator for understanding an organization's Publication 78 data. Subordinate
              organizations in group exemptions inherit the Pub78 status of the parent
              organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_organization_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Organization name as it appears in the Publication 78 data.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_state</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The state of the organization as it appears in the Publication 78 data.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">pub78_verified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Whether the organization is listed on the most current Publication 78. Also known
              as the Cumulative List of Organizations, IRS Publication 78 lists all organizations to
              which charitable contributions are tax deductible.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">reinstatement_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Date of reinstatement, if any.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">report_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">The date and time the Charity Check API returned the result. Reported in
              Greenwich Mean Time (GMT).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">revocation_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Indicates the revocation code provided by the IRS in the Automatic Revocation
              file.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">revocation_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Date of revocation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ruling_month</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This is the month on a ruling or determination letter recognizing the
              organization's exempt status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">ruling_year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">This is the year on a ruling or determination letter recognizing the
              organization's exempt status.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">state</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">State (abbreviation) of the organization's address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">state_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">State (full name) of the organization's address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">subsection_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">Subsection code description as it relates to the subsection code that appears in
              the Business Master File. This code identifies the type of tax-exempt organization and
              is often used to determine if contributions to them are tax deductible.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e40 ">zip</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5550e43 ">ZIP code of the organization's address.</td>

          </tr>
        </tbody>
      </table>