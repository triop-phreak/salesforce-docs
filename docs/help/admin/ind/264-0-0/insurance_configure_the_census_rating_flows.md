---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2175223006ebfba68645307952186995d5a796132e260d672b059b61360fab34
title: Configure the Census Rating Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_census_rating_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_census_rating_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cbf9ba1ce9fc99217f05c5e1731235d0b04558ec9ddf149fe686588c1eead45
description: "Large group census rating uses two flows: Generate Census Rating and Finish Processing Census Rating. Use these flows as templates by cloning them."
products:
  - Insurance
release: "264"
---
# Configure the Census Rating Flows

Large group census rating uses two flows: Generate Census Rating and Finish Processing Census Rating. Use these flows as templates by cloning them.

Before you start configuring flows in your own org, familiarize yourself with the basics of building a flow by using Flow Builder. See [Build a Flow](https://help.salesforce.com/s/articleview?id=platform.flow_build.htm&type=5).

- **[Configure the Generate Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_generate_census_rating_flow.htm&release=264.0.0&type=5)**  
    Use this flow to compile available products for group census members and generate rating processes.
- **[Customize the Generate Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_generate_census_rating_flow.htm&release=264.0.0&type=5)**  
    To use the Generate Census Rating flow for large group quoting, add the fields you use for rating to action elements.
- **[Considerations and Guidelines for the Generate Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_considerations_and_guidelines_for_the_generate_census_rtng_flw.htm&release=264.0.0&type=5)**  
    After you configure and customize the Generate Census Rating flow, keep this information in mind when using the flow in your org.
- **[Configure the Finish Processing Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_finish_processing_census_rating_flow.htm&release=264.0.0&type=5)**  
    Use this flow to finish processing a rating batch job, update the rating request status, and send a status notification.