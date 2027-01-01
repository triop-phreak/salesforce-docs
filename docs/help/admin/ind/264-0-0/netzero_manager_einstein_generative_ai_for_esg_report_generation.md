---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 692c893ecc7428d4653432d39f48eefc0115ee86d9f7a418129ea23930b14ad5
title: Einstein Generative AI For ESG Report Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_einstein_generative_ai_for_esg_report_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_einstein_generative_ai_for_esg_report_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4699f023d3aa334fbd950df295e38c3d8f0de8405e835c0cca922f0d5aedf1ac
description: Most companies are expected to file different types of environment, social, and governance (ESG) reports periodically to disclose carbon emissions that they own for their operations. Reports include the company initiatives for reducing carbon emissions. Most of the information in these reports remains consistent, so you can often reuse it between different report types. However, the content is scattered throughout multiple documents, or multiple frameworks.
products:
  - Net Zero
release: "264"
---
# Einstein Generative AI For ESG Report Generation

Most companies are expected to file different types of environment, social, and governance (ESG) reports periodically to disclose carbon emissions that they own for their operations. Reports include the company initiatives for reducing carbon emissions. Most of the information in these reports remains consistent, so you can often reuse it between different report types. However, the content is scattered throughout multiple documents, or multiple frameworks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

Use Einstein generative AI to automate response generation from documents, such as previous year reports, policy documents.

- Upload the documents so that Einstein Search breaks up the searchable content into tokens. These tokens are stored in a search index. Indexing content helps the search engine to quickly find relevant results when you search.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)
    
    Important Generative AI supports only PDF files for extraction.
- Ask questions in natural language to get responses. When you search, the search engine breaks up your search terms into tokens. The engine matches the tokens against the index to find matching records, ranking the records by relevance, and returns the results you have access to. Access permissions are based on users' profiles. If an object isn’t available in your user profile, you can’t see results for that object.
- Analyze a response and provide a score to help you evaluate the validity and correctness of a response.
- Show the accuracy percentage for the selected answer and recommendations to improve the answer.
- Automate the generation of draft responses from disclosure documents and save them in a Microsoft 365 Word document.
- Summarize, elaborate, or rephrase disclosure responses to ensure accuracy, to enhance efficiency, and to reflect your company's commitment to environmental, social, and governance practices.

- **[Use Uploaded Documents to Ground Answers](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_ground_answers_using_uploaded_documents.htm&release=264.0.0&type=5)**  
    Ground the information in the uploaded disclosure reports to create comprehensive records that capture the essential fields and data. Einstein generative AI uses the information to produce accurate, relevant, and contextually appropriate outputs based on your data and use cases allowing for more personalized and trusted responses.
- **[Search for Answers With Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_search_answers_by_using_einstein_generative_ai.htm&release=264.0.0&type=5)**  
    Use the Einstein generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in or the Salesforce Disclosure and Compliance Hub for Google Docs add-in to search for disclosures.
- **[Search for Disclosure Guidance](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_search_for_disclosure_guidance.htm&release=264.0.0&type=5)**  
    A disclosure question can have multiple related questions and the guidance provided with the question from the disclosure authority describes the expected response for each of them. You can view the guidance associated with the question by drilling down on the question from the add-in. Rich text is supported for guidance text.
- **[Analyze the Answers with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analyze_answers_using_einstein_generative_ai.htm&release=264.0.0&type=5)**  
    Improve environment, social, and governance (ESG) report accuracy by using the generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word Word add-in or the Salesforce Disclosure and Compliance Hub Connector add-on. Generative AI compares the question, guidance for the question, and the response to identify distinct guidelines to evaluate the response. It then compares the answer with the identified guidelines to evaluate the response. Generative AI identifies the shortcomings and provides feedback on how to improve the response. To evaluate the validity and correctness of a response, an accuracy percentage score is shown by considering criteria such as the completeness of the answer and the syntax.
- **[Revise Disclosure Responses During Authoring with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_revise_responses_during_authoring_using_einstein_generative_ai.htm&release=264.0.0&type=5)**  
    Summarize, elaborate, or rephrase disclosure responses by using Einstein generative AI. Revising disclosure responses not only improves process efficiency but also shows your company's commitment to environmental, social, and governance practices. To enhance the credibility and transparency of the responses, revise the answers during the disclosure creation process.
- **[Save Disclosure Responses to Assessment Framework](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_save_disclosure_responses_assessment_framework.htm&release=264.0.0&type=5)**  
    To maintain a single source of truth for environmental, social, and governance (ESG) disclosure questions and responses year over year save the responses from the Microsoft 365 Word or Google Docs document to the Assessment Framework. You can later modify the tone or include additional information based on the framework requirements, reducing redundancy in the Information Library.
- **[Link Report Content With Source to Create Latest and Auditable Reports](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5)**  
    Create accurate and auditable environmental, social, and governance (ESG) reports in Microsoft 365 Word or Google Docs documents. Link data in the report with its source by using snippets and data links.
- **[Manage First Draft of ESG Disclosure](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_first_draft_of_esg_disclosure_automatically.htm&release=264.0.0&type=5)**  
    Generate the first draft of responses for environment, social, and governance (ESG) disclosures in a Microsoft 365 Word or Google Docs document by using Einstein to Generate Draft Response Document. This feature analyzes previous years’ reports, policy documents, and Information Library to automatically generate accurate and consistent responses. ESG reporting managers can review and modify these responses as needed.

#### See Also

- [Einstein Search](https://help.salesforce.com/s/articleView?id=ai.search_map.htm&type=5&language=en_US)
- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)
- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.")