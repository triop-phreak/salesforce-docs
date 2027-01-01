---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec68b345182528e30d7d12e023377523aa03ce43dc73a4111791af6b6192cd2d
title: Provide Insights into Policy Decisions in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_provide_insights_policy_decisions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_provide_insights_policy_decisions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f79d79321c91c91ec3daaf567890ad0d8d90cbe0868e8e17d0effda6b7b6b8b
description: Quickly view the reasoning behind Business Rules Engine determinations and calculations.
products:
  - Public Sector
release: "264"
---
# Provide Insights into Policy Decisions in Public Sector

Quickly view the reasoning behind Business Rules Engine determinations and calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Give Public Sector reviewers insights into fee calculations, eligibility determinations, and benefit calculations so they can share the rationale behind application decisions with constituents. For example, consider the constituent who applied for a permit to open a salon at their residence. They're thrilled when they're granted the permit, but they notice that they were charged more than the base fee documented on the city's permitting website, so they call to ask about the discrepancy. With Decision Explainer, the application reviewer can see the application's history, the expression set that was used to evaluate it, and tell the constituent why they were charged an additional fee.

To set up Decision Explainer, create the records for each object and business rule, and give application reviewers access to decision logs on application record pages. Use these Decision Explainer objects to store and locate the metadata associated with every business rule.

- **[Create Application Subtype Definitions](https://help.salesforce.com/s/articleView?id=ind.psc_create_application_subtype_definitions_public_sector.htm&release=264.0.0&type=5)**  
    Define the types of applications used in your Decision Explainer entities, such as a licensing application or a permit application.
- **[Create Business Process Type Definitions](https://help.salesforce.com/s/articleView?id=ind.psc_create_business_process_type_definitions_public_sector.htm&release=264.0.0&type=5)**  
    Define the types of business processes that are applied in your Public Sector rule, such as approving an application for an individual or for a business.
- **[Create Explainability Action Definitions](https://help.salesforce.com/s/articleView?id=ind.psc_create_explainability_action_definitions_public_sector.htm&release=264.0.0&type=5)**  
    Define where the metadata for your Decision Explainer business rules are stored in Public Sector.
- **[Create Explainability Action Versions](https://help.salesforce.com/s/articleView?id=ind.psc_create_explainability_action_versions_public_sector.htm&release=264.0.0&type=5)**  
    Define and store versions of the explainability actions used by your Decision Explainer business rules in Public Sector.
- **[Integrate Business Rules Engine with Decision Explainer](https://help.salesforce.com/s/articleView?id=ind.psc_integrate_bre_de.htm&release=264.0.0&type=5)**  
    Make your form and business rule available to Decision Explainer so that reviewers in Public Sector can access decision logs.
- **[Add the Decision Explainer Log History Component to Application Record Pages](https://help.salesforce.com/s/articleView?id=ind.psc_add_decision_explainer_log_component.htm&release=264.0.0&type=5)**  
    Add the Decision Explainer Log History component to the appropriate Lightning record pages so that application reviewers can see an application's decision explanations.
- **[Share Decision Explanations with Constituents](https://help.salesforce.com/s/articleView?id=ind.psc_admin_decision_exp_constituents.htm&release=264.0.0&type=5)**  
    Give constituents insights into the reasoning behind application decisions in your Public Sector Experience Cloud site.