---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f81382b30cc6210eb035c981a6caa9fa970eb6334edc35354f7602486d5606e
title: Considerations and Limitations in Insurance Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30ce437fb8eccfc2463bdeb424b44bec728f89dfc7ecd710f295d2bd9d6ae95a
description: Here are some considerations and limitations to keep in mind about Brokerage features.
products:
  - Insurance
release: "264"
---
# Considerations and Limitations in Insurance Brokerage

Here are some considerations and limitations to keep in mind about Brokerage features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

## Splits

- The split arrangement search feature doesn't support special characters.
- When using the Offset Duration in Producer Split Assignment, the end date for the first assignment and the effective date of second assignment is populated with a date that's one day later than it should be. The workaround is to update the date manually.
- The dynamic enum values can’t be cleared once they're selected. The workaround is to delete thes row needs to be deleted.
- In-bulk reassignment, only 50 records can be reassigned at once.

## Setup

- The Insurance Rate Plan ID and Type fields can't be selected from Visible columns in Rate Plan Type Configuration.
- The dynamic enum values can’t be cleared once they're selected.
- Deleting empty rows in data table.
- The API names need to be manually entered for Context Definition, Expression Set Definition, and Batch Process Job Definition for Insurance Policy Lifecycle Configuration, Policy Management, and Commission Processing repsectively.
- On saving commission statement line item type configuration, if required field is not set,the error shows API names of the respective fields instead of labels.
- Localization is not complete for all labels.

## Policy Lifecycle

- The maximum number of entities in context definition is 50 and for the context persist API is 15 entities. Hence, customers can extend out-of-the-box context definition and add a maximum of 500 attributes, but can't add more than 15 entities.
- The maximum number of records in the insurance policy hierarchy is 40,000.

## Commission Processing

- The maximum number of batch jobs available is 5.
- For the book of bsusiness split type, the Producer Allocation Amount field isn't visible as a related list.