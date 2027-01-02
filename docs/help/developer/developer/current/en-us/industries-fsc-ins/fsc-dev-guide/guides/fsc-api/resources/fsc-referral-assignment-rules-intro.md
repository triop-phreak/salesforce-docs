---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33bc72d70305ee3d5539ea11bbe6462a71008629af75e8855f64e98c8372484e
title: Referral Assignment Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/fsc-referral-assignment-rules-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-referral-assignment-rules-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cd34e2da1ad59a38169400519f0ed75b4868b9712d22da6a57ccf012659b9d3
products:
  - Financial Services
---

# Referral Assignment Rules

Use these resources to create, retrieve, update, delete, activate, deactivate, and reorder referral assignment rules, and to get metadata for building rule conditions. Referral assignment rules automatically assign referrals to a user or queue when the referral matches the rule conditions.

-   **[Referral Assignment Rule (DELETE)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-delete.md)**  


    Delete a draft or inactive assignment rule and its related rule configuration. Before deleting an active assignment rule, you must deactivate it.

-   **[Referral Assignment Rule (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-get.md)**  


    Get the details of a single referral assignment rule by its API name, including status, sort order, conditions, and assignee.

-   **[Referral Assignment Rule (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-patch.md)**  


    Update a draft or inactive assignment rule, including its name, description, conditions, condition requirement, and assignee. Include the complete rule definition in the request body. This API replaces the entire schema of an assignment rule definition. Before updating an active rule, deactivate it.

-   **[Referral Assignment Rule Status (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rule-status.md)**  


    Activate or deactivate a referral assignment rule. Active rules are used to automatically assign referrals to the right user or queue. Inactive rules are saved but not used.

-   **[Referral Assignment Rules (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-get.md)**  


    Get the details of all referral assignment rules sorted by sequence number.

-   **[Referral Assignment Rules (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-post.md)**  


    Create a draft referral assignment rule with conditions and an assignee. The rule isn’t active until you activate it separately.

-   **[Referral Assignment Rules Condition Metadata (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-metadata.md)**  


    Get metadata such as fields and supported operators for building referral assignment rule conditions.

-   **[Referral Assignment Rules Context Definition (PUT)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-context-definition.md)**  


    Validate a context definition and save it as the referral assignment context. The context definition is saved only when it is active and contains a Referral node. If the selected context definition is incompatible with the existing assignment rules and one or more rules exist, the context definition is not saved. The response sets requiresRuleReset to true and ruleCount to the number of rules that a reset would delete. Send the request again with forceReset set to true to delete those rules and save the new context definition.

-   **[Referral Assignment Rules Expression Set (PUT)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-expression-set.md)**  


    Validate an expression set and save it as the referral assignment expression set. The expression set is saved only when its ID is valid.

-   **[Referral Assignment Rules Reorder (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-order.md)**  


    Update the evaluation order of referral assignment rules. Lower sort order values are evaluated first. Rules that aren’t included in the request keep their current order.


