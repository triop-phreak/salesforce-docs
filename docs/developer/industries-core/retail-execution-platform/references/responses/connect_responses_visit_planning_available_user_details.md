---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4d89fd8134c7989e4d1de81f74f58def9da37cdccb7eb79628c14c834e4073c
title: Visit Planning Available User Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_visit_planning_available_user_details.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_available_user_details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf38b5f76c3e8a345072636380c1dbda18cac48572ff8eda900ef0823e6d4948
products:
  - Consumer Goods
---
# Visit Planning Available User Details

Represents a user with their account assignments for visit planning.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`userId`|String|Identifies the User ID.|68.0|
|`userFields`|Object|Contains requested user fields keyed by User.FieldName.|68.0|
|`accountAssignments`|[Visit Planning Account Assignment Details](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_account_assignment_details.md)[]|Contains accounts assigned to the associated user.|68.0|
