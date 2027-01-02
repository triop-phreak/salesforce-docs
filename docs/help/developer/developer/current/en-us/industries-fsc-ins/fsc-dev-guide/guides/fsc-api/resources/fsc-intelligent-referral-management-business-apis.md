---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b87b4963236d714090f1ad8d8eece6e9b580ea7af8c50ba0578af77946889d9c
title: Intelligent Referral Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/fsc-intelligent-referral-management-business-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-intelligent-referral-management-business-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd83e5a144fc4a71d565cb37fda9a5ec4f93538260296d88c82ccf581b6f5772
products:
  - Financial Services
---

# Intelligent Referral Management

Use the API resources available with Intelligent Referral Management to create and manage referral intake forms and configure referral assignment rules to speed up referral submissions.

-   **[Referrals (PUT)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral.md)**  


    Create a referral record or update an existing referral record. This API submits the referral through the context service, saves the changes, and returns the IDs of the created or updated records in the response.

-   **[Referral Form Configurations (GET, PUT)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-form-configuration.md)**  


    Create or update a referral form configuration record along with its steps, sections, fields, welcome screen, and success screen. Get a paginated list of referral form configuration records.

-   **[Referral Form Configuration Definitions (DELETE, GET, PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-form-configuration-definition.md)**  


    Retrieve, activate, deactivate, or delete a referral form configuration definition and its related configurations by the definition ID. This API updates only the definition's activation status and doesn't modify its steps, sections, fields, or other configuration settings.

-   **[Referral Assignment Rules](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-referral-assignment-rules-intro.md)**  


    Use these resources to create, retrieve, update, delete, activate, deactivate, and reorder referral assignment rules, and to get metadata for building rule conditions. Referral assignment rules automatically assign referrals to a user or queue when the referral matches the rule conditions.


