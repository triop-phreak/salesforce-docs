---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7356b63e8650186566906d07382f47ba260e5fd8401a0ebae953c2754725503
title: How Independent Software Vendors Configure Disclosures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_how_independent_software_vendors_configure_disclosures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_how_independent_software_vendors_configure_disclosures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be7e0a5d6f70f14d42f4fd19f7fc2ef339a1ba479e9c837ce72db163f861d1e8
description: Independent software vendors (ISVs) can create questions in Discovery Framework and configure a guided process in Omnistudio to store responses and generate disclosures.
products:
  - Net Zero
release: "264"
---
# How Independent Software Vendors Configure Disclosures

Independent software vendors (ISVs) can create questions in Discovery Framework and configure a guided process in Omnistudio to store responses and generate disclosures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8813e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8813e72 ">To create questionnaire and Omnistudio form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8813e72 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8813e72 ">To create packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8813e72 ">Create AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

Here's an image that shows the high-level steps how the ISVs configure disclosures.

![ISV flow for Disclosure and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/net_zero_admin/images/nzc_dch_disclosure_isv_flow.png)

1. Configure interest tags to manage commonly used responses or clauses in a central location for easy search and associations. See [Configure Interest Tags to Tag your Disclosure Questions and Responses](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_interest_tags_to_tag_your_disclosure_questions_and_responses.htm&release=264.0.0&type=5 "Interest tags are used to tag a user’s disclosure questions and response preferences. Search for common interest tags to look for responses when filling out the disclosure questionnaire. Make sure that everyone in your company uses a common interest tag dictionary and records are consistently tagged with terms from that global repository.").
2. Define questions, question sets, and use them to form questionnaires in Discovery Framework. See [Manage Disclosure Questionnaire Information Using Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&release=264.0.0&type=5 "Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.").
    
    Define the general flow of how data is collected through questionnaires using Omnistudio. See [Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US). Map quantitative responses from records in your org using Omnistudio Data Mappers and integration procedures. See [Omnistudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US).
3. Define the structure, content, and format of generated disclosure documents. See [Define Disclosure Document Generation](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&release=264.0.0&type=5 "Use Omnistudio Document Generation to generate disclosures using the client-side or server-side Omniscripts.").
4. Set up disclosure metadata to bind the common components and the Omniscript that must be launched. See [Set Up Disclosure Metadata](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&release=264.0.0&type=5 "Use metadata to bind the common components, such as the disclosure type, description, description version, and the Omniscript, or Microsoft 365 Word, or Google Doc documents.").
5. Package disclosure questions, flows, and disclosure metadata to distribute to users. See [Package the Disclosures for Distribution](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_package_disclosures_for_distribution.htm&release=264.0.0&type=5 "You can package your disclosures to distribute to other Salesforce users and organizations, including those outside your company.").

- **[Package the Disclosures for Distribution](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_package_disclosures_for_distribution.htm&release=264.0.0&type=5)**  
    You can package your disclosures to distribute to other Salesforce users and organizations, including those outside your company.