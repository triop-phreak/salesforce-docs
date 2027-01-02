---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb593df40d5ef6f86c819a85e5901b244be849f4cb0918b8c4e7d4e0557c5800
title: Financial Goal Query Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-query-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-query-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2140fe50292f5eedbd6251456e1887475b82be0f3eceac072611b36acc050d3d
products:
  - Financial Services
---

# Financial Goal Query Input

Query input for financial goals and goal members based on a parent record ID. The parent can be a Person Account or Household.

## JSON Example


```nolang
{
  "financialGoalFields": [
    "Name",
    "Description",
    "ActualAmount",
    "CompletionDate"
  ],
  "financialGoalPartyFields": [
    "AccountId",
    "Account.Name"
  ],
  "filterCriteria": [
    {
      "fieldName": "FinancialGoal.Type",
      "operator": "equals",
      "value": "Retirement"
    }
  ],
  "offset": 1,
  "limit": 10,
  "sortBy": "DESC",
  "orderBy": "FinancialGoal.Name"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filterCriteria`|[Filter Criteria](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-filter-criteria-input.md)[]|Filter criteria for the results.|Optional|59.0|
|`financial​GoalFields`|String[]|List of developer names of the fields from the FinancialGoal object to be retrieved.|Required for 59.0, Optional for 60.0|59.0|
|`financialGoal​FundingFields`|String[]|List of field developer names from the FinancialAccount object to be retrieved.|Optional|60.0|
|`financialGoal​PartyFields`|String[]|List of field developer names from the FinancialGoalParty object to be retrieved.|Optional|59.0|
|`limit`|Integer|Maximum number of financial goals returned in each response.|Optional|59.0|
|`offset`|Integer|Offset for paging through returned financial goals.|Optional|59.0|
|`orderBy`|String|Fully qualified developer name of the field used to sort the results.|Optional|59.0|
|`sortBy`|String|Sort the results by `Asc` or `Desc` order.|Optional|59.0|

