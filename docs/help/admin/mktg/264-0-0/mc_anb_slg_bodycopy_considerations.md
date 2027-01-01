---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55657b49677102f3c06a0356c2ae02f2c78222a5742e33ee5e1bd3b84e4b1f8b
title: Considerations for Generating Subject Lines and Body Copy in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_slg_bodycopy_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_slg_bodycopy_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a942af3d185ebefa8cd8a7c97449729766a314e24f8a5c4b927b5356c53a0b5
description: When using Subject Line Generation and Body Copy Generation, keep in mind these usage limits and considerations.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Considerations for Generating Subject Lines and Body Copy in Marketing Cloud Engagement

When using Subject Line Generation and Body Copy Generation, keep in mind these usage limits and considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

## Language and Locale Support

Subject Line Generation and Body Copy Generation supports these languages and culture codes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.70422535211268%">
          <col style="width:41.12676056338028%">
          <col style="width:28.169014084507044%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54949e62">Language</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54949e65">locale</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54949e68">culture code</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d54949e62 ">English</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (Australia)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_AU</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (Canada)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_CA</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (India)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_IN</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (Ireland)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_IE</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (New Zealand)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_NZ</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (Singapore)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_SG</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (United Kingdom)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_UK</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">English (United States)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_US</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54949e62 ">French</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">French (Canada)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">fr_CA</td>

          </tr>
          <tr class="">
            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">French (France)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">fr_FR</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e62 ">German</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">German (Germany)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">de_DE</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e62 ">Italian</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">Italian (Italy)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">it_IT</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e62 ">Japanese</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">Japanese (Japan)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">ja_JP</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e62 ">Portuguese</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">Portuguese (Brazilian)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">pt_BR</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e62 ">Spanish</td>

            <td data-label="locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e65 ">Spanish (Spain)</td>

            <td data-label="culture code" class="slds-cell-wrap" style="vertical-align:top;" headers="d54949e68 ">en_ES</td>

          </tr>
        </tbody>
      </table>

## Large Language Model Support

Subject Line Generation and Body Copy Generation supports this model.

| Model |
| --- |
| OpenAI GPT-4o mini |

## Einstein Trust Layer Service Support

Subject Line Generation and Body Copy Generation support these Trust Layer services.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54949e292">Service</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54949e295">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e292 ">Dynamic Grounding with Secure Data Retrieval</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e295 ">For Brand Setup, Key Message, and Sample Copy</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e292 ">
              <p style="margin-bottom:0;" dir="ltr">Prompt Defense (System policies and prompt injection detection)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e295 ">Yes - full support</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e292 ">Data Masking</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e295 ">enablePiiMasking is enabled</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e292 ">Toxicity Detection</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e295 ">Available in the Audit Log in Einstein Copy Insights Setup</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e292 ">Audit and Feedback</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54949e295 ">Available in the Audit Log in Einstein Copy Insights Setup</td>

          </tr>
        </tbody>
      </table>

## Region Support

Subject Line Generation and Body Copy Generation support these models for geo-aware request routing.

 
| Model | api name |
| --- | --- |
| GPT 4 Omni (GPT-4o) mini | llmgateway\_OpenAIGPT4OmniMini |

## Feature and Einstein Requests Usage

Einstein Requests is a usage metric for generative AI. The use of generative AI capabilities in either a production or sandbox environment consumes Einstein Requests and possibly Data 360 credits.

Subject line generation and body copy generation don't consume credits for AI Usage.

## Feature Limits

Your enterprise account has a lifetime limit of 10,000 inferences. Contact your Salesforce representative for additional inferences.