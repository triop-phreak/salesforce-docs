---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1250bf3ccba31de9cffc503855ce22a97b05b7aaef44666685cfe1098a92bdb
title: Enable the Disclosure and Compliance Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_enable_disclosure_and_compliance_hub.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f12a17f0ef44bae534e69807a697bac924036d3181806b3b081b4ed783755bc
description: Extract data, answer questions, collaborate with other users, and generate disclosures with Disclosure and Compliance Hub.
products:
  - Net Zero
release: "264"
---
# Enable the Disclosure and Compliance Hub

Extract data, answer questions, collaborate with other users, and generate disclosures with Disclosure and Compliance Hub.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22943e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22943e84 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22943e84 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22943e84 ">To enable Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22943e84 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22943e84 ">To enable Einstein for disclosure authoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22943e84 ">Use Einstein to Author Disclosures</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Disclosure and Compliance Hub, and then select **Disclosure and Compliance Hub Settings**.
2. To generate disclosures, turn on Manage Disclosure and Compliance Hub.
3. Turn on these settings as needed.
    - Use Disclosure and Compliance Hub Plugin
        
        Generate disclosure reports with the Salesforce Disclosure and Compliance Hub add-in for Microsoft 365 Word or Salesforce Disclosure and Compliance Hub Connector add-on for Google Docs.
    - Manage ESG Reports
        
        Create environmental, social, and governance (ESG) reports by using predefined report templates.
    - Manage CSRD Reports
        
        Create CSRD reports with the disclosure and compliance hub.
        
        You can enable this setting only when you turn on Net Zero Cloud , enable Design Document Templates in Salesforce under Document Generation, and set Get Disclosure and Compliance Hub Plugin to either Microsoft Office 365 or Google Doc.
        
        See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US) and [Enable Design Document Templates in Salesforce Setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_enable_design_document_templates_in_salesforce.htm&type=5&language=en_US).
    - Information Library
        
        Collect and organize ESG information into a single source and use it across multiple reports and disclosures.
    - Einstein for Disclosure Authoring
        
        Author disclosure reports with generative AI.
        
        You can enable this setting only when the Use Disclosure and Compliance Hub Plugin is either Microsoft 365 Word or Google Docs.
    - Einstein for Response Enrichment
        
        Analyze and enrich disclosure responses with generative AI. You can enable this setting only when the Einstein for Disclosure Authoring is on.
    - Einstein Search for Disclosures
        
        Search for disclosures with generative AI. You can turn on this setting only when Einstein for Disclosure Authoring is on.
    - Einstein to Generate Draft Response Document
        
        Generate the draft disclosure response document with generative AI. You can enable this setting only when the Einstein for Disclosure Authoring is on.
        
        You can enable this setting only when the Use Disclosure and Compliance Hub Plugin is either Microsoft 365 Word or Google Docs.