---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5eda943ba17ee5746bf0e95c280d9358deadce79e00212e1422fb0e61e1e17a2
title: Enable Einstein for Information Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_enable_einstein_for_dch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_for_dch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3dc6c913e6d2a7a9ec33cbedaa8a01b9f3f496eb943153a20396606f2402278
description: Use Einstein generative AI to collect, organize, and improve the overall efficiency of your Information Library. You make data-driven decisions and streamline your workflows, ensuring that your environmental, social, and governance (ESG) information is always up-to-date and easily accessible.
products:
  - Net Zero
release: "264"
---
# Enable Einstein for Information Library

Use Einstein generative AI to collect, organize, and improve the overall efficiency of your Information Library. You make data-driven decisions and streamline your workflows, ensuring that your environmental, social, and governance (ESG) information is always up-to-date and easily accessible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3015e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3015e84 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3015e84 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3015e84 ">To enable Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3015e84 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3015e84 ">To enable Einstein for disclosure authoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3015e84 ">Use Einstein to Author Disclosures</td>

          </tr>
        </tbody>
      </table>

As a system administrator, before you enable the settings:

- Confirm that your org has the Einstein for Disclosure and Compliance Hub and the Einstein Prompt Templates permission set licenses.
    
    See [Assign a Permission Set License to Users](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_assign_permset_license.htm&type=5&language=en_US).
- Assign the Einstein for Disclosure and Compliance Hub User, the Disclosure and Compliance Hub User, and the Prompt Template User permission sets to the users.
- To get started with generative AI, turn on Einstein generative AI.
    
    See Enable Einstein Generative AI in [ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Disclosure and Compliance Hub, and then select **Disclosure and Compliance Hub Settings**.
2. To generate disclosures, turn on **Manage Disclosure and Compliance Hub**.
3. Turn on Information Library.
4. Turn on this setting as needed. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d3015e183-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d3015e183-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d3015e183-option" id="d3015e194"> Einstein for Information Library </th>

            <td style="vertical-align:top;" headers="d3015e183-desc d3015e194">Manage the Information Library with generative AI.<p>This feature uses <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Generative AI</a> and consumes Einstein
                Requests. <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Generative AI Features</a> are provided on a
                separate infrastructure with different security protections and physical hosting locations
                than the Services. See <a href="https://www.salesforce.com/company/legal/trust-and-compliance-documentation/" target="_blank">Salesforce Trust and Compliance Documentation</a> for
                more information.</p>
            </td>

          </tr>
        </tbody></table>