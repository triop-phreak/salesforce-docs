---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 547a51846f524b79fdc8c7514fd79687c48d0dad7e665e292c37abea45bf75f9
title: User Personas for Retail Execution (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_userpersona.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_userpersona.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e714e10f4b40e393a919c8f1ad1707cbc1a73561de496cc3a13c361fb61b2558
description: Consider the functions of the users in your Salesforce org and the permissions they need. Plan your hierarchy, identify your initial groups of users, and then set them up in your org. We recommend that you create at least two permission sets, one for sales managers and the other for field reps.
products:
  - Consumer Goods
release: "264"
---
# User Personas for Retail Execution (Base Model)

Consider the functions of the users in your Salesforce org and the permissions they need. Plan your hierarchy, identify your initial groups of users, and then set them up in your org. We recommend that you create at least two permission sets, one for sales managers and the other for field reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

 
| Permission Set | Description |
| --- | --- |
| Sales Manager | Standard Retail Execution User. Ability to manage day-to-day Retail Execution processes such as create visits, create tasks, and assign visits to field reps. |
| Field Rep | Limited ability to modify visits and tasks and capture records of store visits. Allow your field reps to create visits by giving them the create permission for Visits object. |
| Delivery Rep | Limited ability to modify visits and delivery tasks, and capture records of store visits. |

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)