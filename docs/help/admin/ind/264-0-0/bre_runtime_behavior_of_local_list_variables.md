---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dffc2000ff93687e3e8ab59506b558d5fd3751fdeab8751ce05d9805c73707c
title: Runtime Behavior of Local List Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_runtime_behavior_of_local_list_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_runtime_behavior_of_local_list_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76badc6f4dff66c3ac9354c59b8d69fee80aea11df3474141060cc0cbd9368b9
description: The runtime behavior of local list variables deviates from standard context attribute execution when dealing with hierarchical parent-child relationships.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Runtime Behavior of Local List Variables

The runtime behavior of local list variables deviates from standard context attribute execution when dealing with hierarchical parent-child relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Take a sample context definition with the following hierarchy:

Country <Context node>

- countryName <Context attribute>
- state <Context node>
    - stateName <Context attribute>
    - city <Context node>
        - cityName <Context attribute>
        - cityPopulation <Context attribute>
        - cityType <Context attribute>
        - localCityName <Local list attribute>\-

Say that you hydrate this context definition with 3 records for Country, 5 records for State in each country, and 10 records for City in each state. For example,

- Country: USA, India, Canada
- Under the country = USA, we have 5 States: California, Texas, New York.. and so on.
- Under the State = California, we have 10 cities: Los Angeles, San Diego, San Jose.. and so on.

## Standard Context Execution

When you equate a higher-level parent attribute (such as countryName) to a lower-level context attribute (such as cityName), the parent data is replicated to match the child’s record count to ensure every row has a value.

For example, in the expression set if we add a calculation step “countryName = cityName”, The cityName attribute will have 150 records.

- "USA" is assigned to the first 50 cityName records.
- "India" is assigned to the next 50 cityName records.
- "Canada" is assigned to the final 50 cityName records.

## Local List Variable Execution

If you equate that same parent context tag (countryName) to a lower-level local list variable (localCityName), the variable maintains the cardinality of the parent node only.

For example, in the expression set if we add a calculation step “countryName = localCityName”, The localCityName variable will have 3 records - USA, India, Canada.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note

When you equate two attributes that belong to the same node (siblings), both standard context execution and local list variable runtime behave identically because they share the same cardinality. For example, in the expression set if we add a calculation step “cityName = cityType” , the cityType context attribute will have 150 records. Similarly if we add a calculation step “cityName = localCityName” , the localCityName local list variable will have 150 records.