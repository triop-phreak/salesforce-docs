---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cad806240a506db259846bd58a79858df590241ec6dcf535f1bd61e9fad498c
title: Einstein Generative AI for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cf6a5cbcac18a8e38271733151898bf1344db643ea8f07cc35f897920b75eb5
description: Embed Einstein generative AI features in your users’ workflows and help users to serve constituents faster and better.
products:
  - Public Sector
release: "264"
---
# Einstein Generative AI for Public Sector

Embed Einstein generative AI features in your users’ workflows and help users to serve constituents faster and better.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

With Einstein, give your users the insights to quickly make informed decisions. Highlight the required constituent details for a task so that users don't have to click through multiple records to find a constituent’s information. Enable them to determine the required actions for the best outcome while adhering to regulations and policies. Boost user morale and productivity and improve constituent experience, well-being, and satisfaction.

Public Sector includes these features to help you design and deploy generative AI capabilities for your users.

- Prompt Builder: Create a library of reusable, task-specific prompts for large language models (LLMs) for your users. Ground the prompts in constituent data from Salesforce objects by using fields from constituent records, flows, or Apex. Test and revise the prompts to get your users the most relevant response for a task. To learn more about creating prompt templates, see [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US).
- Template-Triggered Prompt Flows: Build flows that get and transform data from Salesforce objects, and add a text output to a prompt template to ground the prompt instructions in constituent data. To learn more about creating flows to add the grounding data to a prompt template, see [Template-Triggered Prompt Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_prompt_template_capability.htm&type=5&language=en_US).
- Einstein Trust Layer: With the Einstein Trust Layer, provide your users with Einstein generative AI capabilities while you uphold the trust of your constituents and safeguard their data and privacy. Take advantage of security agreements that prevent LLM providers from retaining constituent data. Be assured that prompt templates access constituent data based on the roles, permissions, and field-level security configured for the user that's running the prompt. Mask sensitive constituent data in the prompt template and ensure that the data isn’t sent to the LLM. Rely on system policies to reduce hallucinations and toxicity. To learn more about the trust and security framework, see [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US).
- Einstein Summary: Add the Einstein Summary component to a record page and link the component to a prompt template. In the Einstein Summary component, use Einstein to run the prompt template. Einstein starts the corresponding flow to securely add grounding data from the source objects to the prompt, sends the prompt to the LLM, and then shows the LLM’s response to users in the component. Users can copy or edit the response before using it. For a Field Generation prompt template, users can also save the LLM’s response to a record field. To learn more about the component, see [Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US).

To help you get started with Einstein generative AI, Public Sector includes prompt templates and template-triggered prompt flows for sample workflows. Clone and customize the prompt templates and flows, or use them as a reference to create your own prompt templates and flows.

- **[Built-In Einstein Generative AI Features](https://help.salesforce.com/s/articleView?id=ind.psc_built_in_generative_ai_features.htm&release=264.0.0&type=5)**  
    Public Sector includes prompt templates and template-triggered flows for sample Einstein generative AI features. Depending on your use cases, you can embed them in your users’ workflows.
- **[Considerations for Einstein Generative AI Features](https://help.salesforce.com/s/articleView?id=ind.psc_generative_ai_considerations.htm&release=264.0.0&type=5)**  
    For the Einstein generative AI features in Public Sector, consider supported functionality and usage.
- **[Set Up Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_generative_ai.htm&release=264.0.0&type=5)**  
    Enable Einstein generative AI and give users the required permissions to configure or access the generative AI capabilities. Add the Einstein Summary component to the record pages to embed the generative AI features in your users’ workflows. Make sure that you have the Agentforce for Public Sector add-on to use the generative AI features.
- **[Get Application History Overview](https://help.salesforce.com/s/articleView?id=ind.psc_get_application_history_overview.htm&release=264.0.0&type=5)**  
    On an individual application record page, get an AI-generated overview of a benefit application. Find the key dates and the application status. Check the outline of the assessments completed by the constituent for the benefit application.
- **[Get Application Version Comparison](https://help.salesforce.com/s/articleView?id=ind.psc_get_application_version_comparison.htm&release=264.0.0&type=5)**  
    On an individual application record page, get an AI-generated comparison of the assessments completed by the constituent for a benefit application. Find the changes in the information provided by the constituent and determine how the changes affect their benefit eligibility.
- **[Get Household Overview](https://help.salesforce.com/s/articleView?id=ind.psc_get_applicant_household_overview.htm&release=264.0.0&type=5)**  
    On a benefit applicant’s person account record page, get an AI-generated overview of the applicant’s household. Learn about the name, age, and income of household members, and how they’re related to the applicant. Make a note of the benefits that the applicant or any of the household members receives. Use the information to make more informed decisions about their benefit eligibility.
- **[Get License Compliance Summary](https://help.salesforce.com/s/articleView?id=ind.psc_get_license_compliance_summary.htm&release=264.0.0&type=5)**  
    On a business’s account record page, get an AI-generated overview of the business’s licenses and permits. Make note of licenses that are expired, nearing expiry, or pending verification. Identify required licenses and permits that the business hasn’t applied for. Find outstanding regulatory code violations and fees. Use the information to create a plan of action to ensure license compliance.
- **[Get Prior Violation Report](https://help.salesforce.com/s/articleView?id=ind.psc_get_prior_violations_report.htm&release=264.0.0&type=5)**  
    On a visit record page, get an AI-generated overview of regulatory code violations logged during previous inspection visits to a site. Learn about the codes violated and the number of times a violation was reported. Check the status of the violation enforcement actions and use the information to determine the focus areas for the current visit.
- **[Generate a Board Version of a Grant Application (Beta)](https://help.salesforce.com/s/articleView?id=ind.psc_einstein_board_version_of_grant_application.htm&release=264.0.0&type=5)**  
    Grant program officers provide their board members with a distilled version of the grant application that the board members can review for final approval. It can be time consuming to summarize a grant application that calls out the information that the board is most interested in. To save time by quickly generating a board version of the application, use the Einstein Board Version of Grant Application feature.
- **[Generate a Funding Award Summary (Beta)](https://help.salesforce.com/s/articleView?id=ind.psc_einstein_funding_award_summary.htm&release=264.0.0&type=5)**  
    Grantmaking program officers often use a funding award summary to determine the health of a specific grant. Officers use this information to decide how much engagement is needed, if additional funding disbursements can be made, and whether to provide future funding to the recipient. Gathering information to make these determinations is an arduous task. Use the Einstein Funding Award Summary to quickly identify if the grant is meeting its milestones and fulfilling its requirements.
- **[Generate a Notes Summary (Beta)](https://help.salesforce.com/s/articleView?id=ind.psc_einstein_notes_summary.htm&release=264.0.0&type=5)**  
    Use Einstein Notes Summary to quickly absorb information about constituents, participants, or grantees to provide them with the best service possible. For example, major gift officers must learn about the donor before they make a solicitation call. Case managers must familiarize themselves with notes on the program participant before their next interaction. Quickly identify the actions or tasks that were logged in a note but not completed.
- **[Generate a Program and Benefits Summary (Beta)](https://help.salesforce.com/s/articleView?id=ind.psc_einstein_program_and_benefits_summary.htm&release=264.0.0&type=5)**  
    Use Einstein Program and Benefits Summary to quickly draft a program and benefits summary that accurately describes the program progress to stakeholders. Program managers can save the time spent on creating program updates to share with internal and external stakeholders.