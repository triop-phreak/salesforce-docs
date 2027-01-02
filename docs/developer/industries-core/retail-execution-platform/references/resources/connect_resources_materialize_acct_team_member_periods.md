---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1be62de7104d951311a9655436b4a9cd3e16da748f2d119031d432dc1139c0b2
title: Materialize Account Team Member Periods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_materialize_acct_team_member_periods.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_materialize_acct_team_member_periods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32a38b67fcee70cb158eae613b24f45778d3d623373ccb3761576470c471c262
products:
  - Consumer Goods
---
# Materialize Account Team Member Periods

Recalculates AccountTeamMemberPeriod records based on the specified territory's user and account memberships for a specified internal organization unit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/materialize-account-team-member-periods` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

**note:** To run this operation at scale, invoke this API through an Apex batch that selects the records to process and calls the API for one or multiple records.

## Request Body for POST

[Materialize Account Team Member Periods Input](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/requests/connect_requests_materialize_acct_team_member_periods_input.md)

## Response Body for POST

[Materialize Account Team Member Periods Result](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_materialize_acct_team_member_periods_output.md)
