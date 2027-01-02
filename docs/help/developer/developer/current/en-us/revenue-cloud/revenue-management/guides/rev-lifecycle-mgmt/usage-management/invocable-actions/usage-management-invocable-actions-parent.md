---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dd85dc3a44541707201fbd6949febfaa31f0939f1fd32f7dedd6552bc5c9b7a
title: Usage Management Standard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/invocable-actions/usage-management-invocable-actions-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-invocable-actions-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fbbdc2e800c056d794002acee8adb877b5636892da70f431c7ccfb2a3fada9c
products:
  - Revenue Cloud
---

# Usage Management Standard Invocable Actions

Learn more about the standard invocable actions available with Usage Management.

-   **[Invoke Summary Creation Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-invoke-summary-creation.md)**  


    Invoke the service that creates various summaries, such as usage, ratable, and liable summaries where the usage amount is zero. The service also checks and updates the billing period of the usage entitlement account if the billing period is expired.

-   **[Process Consumption Overages Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-process-consumption-overages.md)**  


    Process consumption overages for the usage summary records with `SummaryComplete` status. This action uses the entitlement service to process the overages.

-   **[Refresh Usage Entitlement Bucket Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-refresh-usage-entitlement-bucket.md)**  


    Refresh entitlements by evaluating the usage entitlement bucket records and creating a new usage entitlement entry.

-   **[Retrigger Entitlement Creation Process Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-retrigger-entitlement-creation-process.md)**  


    Retrigger entitlement creation process for failed or unprocessed assets.


**See Also**  


-   [*Actions Developer Guide*: Overview](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro_overview.htm)
-   [*REST API Developer Guide*: Invocable Actions Standard](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm)

-   [*Salesforce Help*: Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_usage_management.htm)

