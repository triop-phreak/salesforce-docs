---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f54df85fc55a47a32e6bc8a836cf81b9aadd870c940bdf9ebb8e5ca426898f6
title: Get to Know the Census Management Workflow for Group Benefits Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_to_know_the_census_management_workflow_for_group_benefits_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_the_census_management_workflow_for_group_benefits_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e21321eb7624269dd6425912bdbdc6438e348bc0f3a7ad6a7dcc615788bd654
description: The Quote Census Lightning web component gives users a straightforward way to incorporate census data into a quote. After a Salesforce admin configures the component and incorporates it into workflows, insurance carrier administrators and brokers upload census data, identify and correct data exceptions, and turn quotes into contracts.
products:
  - Insurance
release: "264"
---
# Get to Know the Census Management Workflow for Group Benefits Quoting

The Quote Census Lightning web component gives users a straightforward way to incorporate census data into a quote. After a Salesforce admin configures the component and incorporates it into workflows, insurance carrier administrators and brokers upload census data, identify and correct data exceptions, and turn quotes into contracts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

The Quote Census Lightning web components insGroupCensus and insOSGroupCensus work with the Salesforce data model's Group Census and Group Census Member objects. To continue to use the Vlocity data model, use the Insurance and Health Managed package Lightning web components insCensus and inOSCensus.

- **[Upload Group Census Data to a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_upload_group_census_data_to_a_quote.htm&release=264.0.0&type=5)**  
    To incorporate census information into a Group Benefits quote, upload it. The group member and dependent data in the census is used to create accurate quotes.
- **[Manage Group Census Data in a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_manage_group_census_data_in_a_quote.htm&release=264.0.0&type=5)**  
    Browse through details about group members, dependents, and plan selections. Add, edit, or delete participant data as needed.
- **[Correct Group Census Data in a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_correct_group_census_data_in_a_quote.htm&release=264.0.0&type=5)**  
    The Quote Census Lightning web component identifies incomplete and invalid census member records by using the trigger and validation rules configured by a Salesforce admin. Zero in on data issues and correct them.
- **[Rate the Product in a Group Benefits Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_rate_the_product_in_a_group_benefits_quote.htm&release=264.0.0&type=5)**  
    After uploading and correcting census data, rate the selected products. If census data continues to change, the rate automatically gets recalculated.