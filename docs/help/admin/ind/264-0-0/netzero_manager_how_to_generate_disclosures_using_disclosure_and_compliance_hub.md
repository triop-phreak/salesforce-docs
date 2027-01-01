---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e850f70392fabb2c4c610a8ce31ff77e42fd3c7666cb6b8263306537cf9a135
title: How to Generate Disclosures Using Disclosure and Compliance Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_to_generate_disclosures_using_disclosure_and_compliance_hub.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_generate_disclosures_using_disclosure_and_compliance_hub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d50f5e90fffa7f6c9cedc1daca445a3fd859d0f60e3b5bce482f5d1ada9f9a9f
description: Net Zero Cloud managers use the Disclosure and Compliance Hub to generate disclosures by gathering qualitative and quantitative responses to questionnaires. You can create formatted disclosures by using a guided process to extract data from Salesforce objects and other data sources.
products:
  - Net Zero
release: "264"
---
# How to Generate Disclosures Using Disclosure and Compliance Hub

Net Zero Cloud managers use the Disclosure and Compliance Hub to generate disclosures by gathering qualitative and quantitative responses to questionnaires. You can create formatted disclosures by using a guided process to extract data from Salesforce objects and other data sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d42847e74">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42847e74 ">To use the Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42847e74 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42847e74 ">To create questionnaires and Omnistudio forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42847e74 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

These are the high-level steps for configuring disclosures.

![Flow for Disclosure and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_dch_disclosure_user_flow_update.png)

1. Set up disclosures and the Disclosure and Compliance Hub. If needed, view the available packaged reporting implementations and import them.
    
    See [Disclosure and Compliance Hub](https://help.salesforce.com/articleView?id=netzero_setup_disclosure_and_compliance_hub.htm&language=en_US) and [Package Disclosures for Distribution](https://help.salesforce.com/articleView?id=netzero_setup_package_disclosures_for_distribution.htm&language=en_US).
2. Store the reusable data in Information Library.
    
    See [Save Snippets to Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "To collect and organize information into a single source and use the information across multiple reports and disclosures use snippets from the Information Library. When you author your report, to reuse some of the information in the report across other reports, you can save the information as snippets in the Information Library. You can get approval from stakeholders on your ESG snippets and open a document to collaborate and reuse your snippets across reports.").
3. Use the snippet data from Information Library in a disclosure.
    
    See [Insert Reusable Content from Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "Search for and insert the content stored in the Information Library into a Microsoft 365 Word document as a snippet link. The Information Library is a single source where you can collect and organize reusable disclosures from multiple reports. The search results show the 25 most recent active clauses based on the relevance.").
4. Author disclosures using Omniscript Forms, or Microsoft 365 Word, or Google Docs.
    
    See [Author Disclosures Using Omniscript Forms](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_omniscript_forms.htm&release=264.0.0&type=5 "Author disclosure reports and add clauses by using Omniscript forms and Discovery Framework."), or [Author Disclosures Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure."), or [Author Disclosures by Using Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.").