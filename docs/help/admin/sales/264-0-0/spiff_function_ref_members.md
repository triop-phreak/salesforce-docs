---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6ee8ae51123e5e9e18be203ccaa16a7aed564157ad884a213d6b23ebdd0654a
title: members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ff7611ace41e3913887c8d4c0c0aa249228a8f31c5549d122f788661eeae984
description: Returns a list of user objects for users who belong to one or more teams in Salesforce Spiff, based on a specific date range and levels of team hierarchy. Optionally return both managers and team members or team members only. To return managers only, use the managers() function.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# members

Returns a list of user objects for users who belong to one or more teams in Salesforce Spiff, based on a specific date range and levels of team hierarchy. Optionally return both managers and team members or team members only. To return managers only, use the `managers()` function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
members(team_or_teams, date_or_date_range, include_managers, level_or_level_range)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| team\_or\_teams | Required | A team or list of teams. Enclose team names in double quotes, exactly as they appear on the Teams page in Spiff. For a list of teams, enclose the list in brackets and separate values with commas, such as `["Team A", "Team B"]`. |
| date\_or\_date\_range | Optional | The time period for the team data. If you specify an individual date, this function uses the beginning and end of the day for the date range. To specify a range of dates, enclose a list in brackets and separate values with commas, such as `[BeginningOfYear, date("2025-02-01")]`. This argument supports other date functions. The default value is `all`, which returns all team members that have ever been part of the team or teams. |
| include\_managers | Optional | A Boolean that specifies whether to include managers in the team member records. |
| level\_or\_level\_range | Optional | An integer that specifies the number of levels in the team hierarchy, relative to team\_or\_teams, to return user records for. To move up in the team hierarchy, specify a negative value. The default value is `0`, which means that the function returns only direct managers for the team\_or\_teams. To specify a range of levels, starting with the highest level, enclose a list in brackets and separate values with commas, such as `[-1, 1]`. |

## Examples

Return the team members for Team A and Team B for the first half of the year.

```
=members(["Team A", "Team B"], [date("2024-01-01"), date("2024-06-30")])
```

Return the current team members for the team above Team A in the hierarchy.

```
=members("Team A", Today, -1)
```

Return team members one level above and one level below Team A.

```
=members("Team A", Today, [-1, 1])
```

Sum quotas for Team A for the year. Combine the `sum()`, `quotas()`, and `members()` functions. The `quotas()` function requires a team object, which the `members()` function provides.

```
=sum(quotas(members("Team A"), "TeamAQuota", beginning_of_year(statement_period.start_date), end_of_year(statement_period.start_date)), amount)
```