---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f785aac548f05c7271d6b4bb08ffc76a054c11f780fc32e0f2b7724515960d
title: Configure Census Management for Group Benefits Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_census_management_for_group_benefits_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_census_management_for_group_benefits_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df529b70d0699bf45f527dd56dda967b343bf445c335aec72d9b102a83e09594
description: Customize the Quote Census Lightning web component for user workflows and create rules that ensure users get the cleanest census data possible.
products:
  - Insurance
release: "264"
---
# Configure Census Management for Group Benefits Quoting

Customize the Quote Census Lightning web component for user workflows and create rules that ensure users get the cleanest census data possible.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

The Quote Census Lightning web components insGroupCensus and insOSGroupCensus work with the Salesforce data model's Group Census and Group Census Member objects. To continue to use the Vlocity data model, use the Insurance and Health Managed package Lightning web components insCensus and inOSCensus.

- **[Considerations for Using the Quote Census Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_considerations_for_using_the_quote_census_lightning_web_component.htm&release=264.0.0&type=5)**  
    The Quote Census Lightning web component provides insurance carrier administrators and brokers a straightforward workflow for managing census data in small and medium group quotes.
- **[Configure Views of Group Benefits Census Data in Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_views_of_group_benefits_census_data_in_quotes.htm&release=264.0.0&type=5)**  
    Show insurance carrier administrators and brokers exactly the right vital statistics and details about uploaded census data. The Quote Census Lightning web component shows certain values by default. To customize views of census data, create field sets with standard and custom fields to suit your business needs.
- **[Create Rules to Verify Uploaded Group Census Data](https://help.salesforce.com/s/articleView?id=ind.insurance_create_rules_to_verify_uploaded_group_census_data.htm&release=264.0.0&type=5)**  
    Use triggers and validation rules that identify incomplete and invalid census data. This helps insurance carrier administrators and brokers identify and resolve exceptions efficiently.
- **[Configure the Quote Page and a Quote Workflow for Census Management](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_quote_page_and_a_quote_workflow_for_census_management.htm&release=264.0.0&type=5)**  
    Give users a straightforward way to incorporate census data directly into a quote or configure a quote workflow by incorporating the Quote Census Lightning web component into an OmniScript.