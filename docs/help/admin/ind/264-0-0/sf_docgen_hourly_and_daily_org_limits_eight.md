---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e713a8580ff4e0c5b521341bc9b81884a37946b7f226acb64abda85ad3e0b23
title: Salesforce Document Generation Hourly and Daily Org Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_hourly_and_daily_org_limits_eight.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38e817b4a955b72f0301aed8348cf838532e3f5a766e3d93d218823e3abbc3fa
description: The system applies limits to the number of server-side and client-side documents an org can generate hourly and daily.
products:
  - Salesforce Document Generation
release: "264"
---
# Salesforce Document Generation Hourly and Daily Org Limits

The system applies limits to the number of server-side and client-side documents an org can generate hourly and daily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note The batch document generation processing limit is 2.5k documents per hour for files smaller than 1 MB. Processing larger files in a batch reduces the overall throughput per hour. In sandbox environments, the DocGen throughput limit is 300 documents per hour and 7,200 documents per day per org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14291e81"><strong> Core</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14291e85"><strong>Document Generation Method</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14291e89"><strong>Users [Internal/External]</strong></th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d14291e93"><strong>Document Generation Limits</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Core" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d14291e81 ">Salesforce Document Generation (without managed package)</td>

            <td data-label="Document Generation Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e85 ">Omniscript (Single Point Request), Apex</td>

            <td data-label="Users [Internal/External]" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e89 "><a name="sf_docgen_hourly_and_daily_org_limits_eight__ul_rq4_yks_sdc"><!-- --></a>
              <ul id="sf_docgen_hourly_and_daily_org_limits_eight__ul_rq4_yks_sdc">
                <li>Salesforce</li>

                <li> Digital Experience</li>

              </ul>
            </td>

            <td data-label="Document Generation Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">2,500 per hour per org </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">10 MB per PDF</td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e85 ">Batch Document Generation</td>

            <td data-label="Users [Internal/External]" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e89 ">Salesforce</td>

            <td data-label="Document Generation Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">2,500 per hour per org </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">10 MB per PDF</td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e85 ">Client-Side Document ‌Generation</td>

            <td data-label="Users [Internal/External]" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e89 ">Not Supported</td>

            <td data-label="Document Generation Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">Not Applicable</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">Not Applicable</td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e85 ">Standard document generation (PDF up to 10 MB)</td>

            <td data-label="Users [Internal/External]" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e89 ">
              <ul>
                <li>Salesforce</li>

                <li> Digital Experience</li>

              </ul>
            </td>

            <td data-label="Document Generation Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">2,500 per hour per org </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">10 MB per PDF</td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e85 ">Large file size document generation in PDF, DOCX, or PPTX (10 MB to 200 MB)</td>

            <td data-label="Users [Internal/External]" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e89 ">Salesforce with a Revenue Cloud Advanced and Revenue Events Starter license</td>

            <td data-label="Document Generation Limits" class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">50 per hour per org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14291e93 ">10 - 200 MB</td>

          </tr>
        </tbody>
      </table>