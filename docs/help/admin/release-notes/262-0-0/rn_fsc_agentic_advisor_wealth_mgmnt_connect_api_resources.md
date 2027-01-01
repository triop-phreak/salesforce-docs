---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6e60045f4063fd991879017ffe80f768f74e9fd49585c542cca79a9d6ece9c2
title: New Connect REST APIs in Agentic Advisor for Wealth Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fsc_agentic_advisor_wealth_mgmnt_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_agentic_advisor_wealth_mgmnt_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb17d18fb339e177d25c43b6278a828e32018a891c95ccd993fee4a9d092ac02
description: Use the new resources to create and manage referral intake forms to speed up referral submissions, get a complete view of each client when they open an account record, and create and manage referral assignment rules to route referrals to the right specialist based on a client's specific financial needs.
products:
  - Cross Cloud
release: "262"
---
# New Connect REST APIs in Agentic Advisor for Wealth Management

Use the new resources to create and manage referral intake forms to speed up referral submissions, get a complete view of each client when they open an account record, and create and manage referral assignment rules to route referrals to the right specialist based on a client's specific financial needs.

Get a paginated list of referral form configuration records, and create or update a referral form configuration record

Make a GET or PUT request to the `/connect/referral-management/form-configurations` resource.

New response body for GET: Referral Form Configuration List

New request body for PUT: Referral Form Configuration Input

New response body for PUT: Referral Form Configuration Response

Retrieve, activate or deactivate, or delete a referral form configuration definition

Make a GET, PATCH, or DELETE request to the `/connect/referral-management/form-configuration-definitions/definitionId` resource.

New response body for GET: Referral Form Configuration Definition Detail

New request body for PATCH: Referral Form Definition Status Update Input

New response body for PATCH: Referral Form Definition Status Update

New response body for DELETE: Referral Form Configuration Definition Delete

Create or update a referral record

Make a PUT request to the `/connect/referral-management/referrals` resource.

New request body: Referral Input

New response body: Referral Response

Get a list of referral assignment rules, and create a referral assignment rule

Make a GET or POST request to the `/connect/referral-management/assignment-rules` resource.

New response body for GET: Referral Assignment Rule List

New request body for POST: Referral Assignment Rule Input

New response body for POST: Referral Assignment Rule Create

Retrieve, update, or delete a referral assignment rule

Make a GET, PATCH, or DELETE request to the `/connect/referral-management/assignment-rules/ruleApiName` resource.

New response body for GET: Referral Assignment Rule

New request body for PATCH: Referral Assignment Rule Update Input

New response body for PATCH: Referral Assignment Rule

New response body for DELETE: Referral Assignment Rule Delete

Activate or deactivate a referral assignment rule

Make a PATCH request to the `/connect/referral-management/assignment-rules/ruleApiName/status` resource.

New request body for PATCH: Referral Assignment Rule Status Update Input

New response body for PATCH: Referral Assignment Rule Status Update

Get metadata for building referral assignment rule conditions

Make a GET request to the `/connect/referral-management/assignment-rules/condition-metadata` resource.

New response body for GET: Referral Assignment Rules Metadata

Update the evaluation order of referral assignment rules

Make a PATCH request to the `/connect/referral-management/assignment-rules/reorder` resource.

New request body for PATCH: Referral Assignment Rule Order Input

New response body for PATCH: Referral Assignment Rules Order

Get household account snapshot

Make a GET request to the `/connect/nextgenwealth/accounts/accountId/snapshot` resource.

New response body: Household Account Snapshot Response

#### See Also

- [_Salesforce Developer Guide:_ Agentforce Financial Services Business APIs](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_business_apis_resources.htm)
- [_Agentforce Financial Services Developer Guide:_ Intelligent Referral Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_intelligent_referral_management_business_apis.htm)