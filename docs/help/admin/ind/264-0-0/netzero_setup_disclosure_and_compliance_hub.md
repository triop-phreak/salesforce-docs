---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e1048fb118fb6efcd94559b995ebb7595cabf580d1a35019528adc39661d5c
title: Disclosure and Compliance Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_disclosure_and_compliance_hub.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_disclosure_and_compliance_hub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fd6b9344a64c15345bcb9985dd622c2b93924cc08ff5f4c3e426a7c7f906e02
description: Use Disclosure and Compliance Hub to extract data, answer questions, improve answers, collaborate with users, and generate disclosures.
products:
  - Net Zero
release: "264"
---
# Disclosure and Compliance Hub

Use Disclosure and Compliance Hub to extract data, answer questions, improve answers, collaborate with users, and generate disclosures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

- **[Prerequisites for Setting Up Disclosures](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_prerequisites_for_setting_up_disclosures.htm&release=264.0.0&type=5)**  
    To set up Disclosure and Compliance Hub, make sure that you have the required licenses and permissions.
- **[Install and Configure Omnistudio](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_install_and_configure_omnistudio.htm&release=264.0.0&type=5)**  
    To help users create a guided interaction for the disclosure questionnaire, you must install and configure Omnistudio.
- **[Create and Assign a Disclosure and Compliance Permission Set Group to Users](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_and_assign_disclosure_and_compliance_permission_set_group.htm&release=264.0.0&type=5)**  
    A permission set group streamlines permissions assignment and management. Bundle permission sets together based on user job functions. Users assigned the permission set group receive the combined permissions of all the permission sets in the group.
- **[Manage Disclosure Questionnaire Information in Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&release=264.0.0&type=5)**  
    Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.
- **[Create a Disclosure and Compliance Hub Profile](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_disclosure_and_compliance_hub_profiles.htm&release=264.0.0&type=5)**  
    Define how users access objects and data, and which actions they can perform.
- **[Give Users Access to the Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_access_to_disclosure_and_compliance_hub.htm&release=264.0.0&type=5)**  
    Add and assign profiles to Disclosure and Compliance Hub users.
- **[Enable the Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&release=264.0.0&type=5)**  
    Extract data, answer questions, collaborate with other users, and generate disclosures with Disclosure and Compliance Hub.
- **[Copy Previously Submitted Disclosure Responses](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_copy_disclosure_responses_from_previously_submitted_responses.htm&release=264.0.0&type=5)**  
    Save time and the effort of entering responses to the same questions repeated every year. By adding the prefill integration to an Omniscript, you can access data from previously submitted responses.
- **[Set Up Interest Tags to Tag your Disclosure Questions and Responses](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_interest_tags_to_tag_your_disclosure_questions_and_responses.htm&release=264.0.0&type=5)**  
    Interest tags are used to tag a user’s disclosure questions and response preferences. Search for common interest tags to look for responses when filling out the disclosure questionnaire. Make sure that everyone in your company uses a common interest tag dictionary and records are consistently tagged with terms from that global repository.
- **[Set Up Disclosure Document Generation](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&release=264.0.0&type=5)**  
    Use Omnistudio Document Generation to generate disclosures using the client-side or server-side Omniscripts.
- **[Add the Server-Side Document Generation Setting for Omnistudio](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_document_generation_setting_for_omnistudio_document_generation.htm&release=264.0.0&type=5)**  
    You can set up the default mechanism for document generation on the server side. Server-side document generation is an asynchronous process that supports large volumes and batch generation.
- **[Integrate Microsoft 365 Azure with Salesforce for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&release=264.0.0&type=5)**  
    Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. To establish a secure connection between Salesforce and the add-in, configure a Microsoft Azure app, authentication provider, and named credential.
- **[Integrate Google Docs with Salesforce for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_google_docs_with_salesforce_for_net_zero_cloud.htm&release=264.0.0&type=5)**  
    Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. To establish a secure connection between Salesforce and the add-in, configure a Google Developer client, authentication provider, and named credential.
- **[Set Up Disclosure Metadata](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&release=264.0.0&type=5)**  
    Use metadata to bind the common components, such as the disclosure type, description, description version, and the Omniscript, or Microsoft 365 Word, or Google Doc documents.
- **[Allowlist External Domains To Show Disclosures in an Inline Frame](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_allow_external_domains_show_disclosures_in_inline_frame.htm&release=264.0.0&type=5)**  
    To enable the Salesforce Disclosure and Compliance Hub Connector for Word app to show your disclosures in an inline frame (iframe), allowlist your org domains in the session settings.
- **[Configure Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_information_library.htm&release=264.0.0&type=5)**  
    Use Information Library to collect and organize Environmental, Social, and Governance information into a single source and use it across multiple reports and disclosures.
- **[ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&release=264.0.0&type=5)**  
    Use Einstein generative AI to streamline the labor-intensive process of drafting environment, social, and governance (ESG) reports. Upload previous years’ reports or any other internal documents such as environmental policies and reduce the time spent in creating responses by using answers generated by analyzing the uploaded documents. You can draft ESG reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. This feature is supported only in English.
- **[Agentforce for Net Zero](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_ai_agents_net_zero_cloud.htm&release=264.0.0&type=5)**  
    Use generative AI to answer questions and draft text snippets from environmental, social, and governance (ESG) disclosure reports. Collect ESG program data, such as utility data, and gain insights and understand trends from environmental data. Engage with multiple stakeholders to collect data.
- **[How Independent Software Vendors Configure Disclosures](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_how_independent_software_vendors_configure_disclosures.htm&release=264.0.0&type=5)**  
    Independent software vendors (ISVs) can create questions in Discovery Framework and configure a guided process in Omnistudio to store responses and generate disclosures.
- **[Manage CSRD Report Templates](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_manage_csrd_report_templates.htm&release=264.0.0&type=5)**  
    Use the improved Corporate Sustainability Reporting Directive (CSRD) reporting template to make your environmental, social, and governance (ESG) reporting easier. The prebuilt CSRD report builder simplifies setup and reduces installation complexity.
- **[Install Net Zero Cloud Disclosures Managed Packages](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_install_disclosures_managed_packages.htm&release=264.0.0&type=5)**  
    Net Zero Cloud offers disclosure packages you can install to create disclosures. These packages provide specific versions of prebuilt disclosure report templates for CDP, Global Reporting Initiative (GRI), and Sustainability Accounting Standards Board (SASB).
- **[Upgrade the Net Zero Cloud Disclosure Managed Package to New Version](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_upgrade_disclosures_package_to_version2.htm&release=264.0.0&type=5)**  
    To generate reports by using the latest Disclosure and Compliance Hub template, upgrade your Net Zero Cloud GRI, or CDP disclosure managed packages from an old version to a new supported version. These packages are available only in English.