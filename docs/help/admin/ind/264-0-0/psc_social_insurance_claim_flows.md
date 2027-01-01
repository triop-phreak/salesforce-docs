---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cb6a6f65ed895086aff09fc388867d8ffabe154a3aebbeb329a3bedb9dba9c2
title: Social Insurance Claim Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_social_insurance_claim_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_claim_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfc5011410b5db61bb93ccd03b7d47ac90c141a78198efc0838d8a9538a63ede
description: Constituents can file claims for social insurance benefits through guided flows on your Experience Cloud site. They can provide the required details, upload supporting documents, and preview and submit their claims. They can also track the status of the claims on the site.
products:
  - Public Sector
release: "264"
---
# Social Insurance Claim Flows

Constituents can file claims for social insurance benefits through guided flows on your Experience Cloud site. They can provide the required details, upload supporting documents, and preview and submit their claims. They can also track the status of the claims on the site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

To make it easy for constituents to file claims and to capture all the details that you require to process the claims, provide guided flows for constituents on your Experience Cloud site. Public Sector includes sample components that you can use to set up two guided flows for workers’ compensation claims: the File a Claim flow and the Respond to Claim flow.

Injured workers can use File a Claim flow to apply for workers’ compensation benefits when they suffer a work-related injury. They can use the flow to:

- Specify the date and time of the injury, the worksite where the injury occurred, and how the injury occurred
- Describe the nature of the injury and its effect on their productivity and well-being
- Indicate their work capacity and upload a supporting certificate from a healthcare provider
- Provide details of their employment and the loss of income due to the injury

When an injured worker files a claim, the flow creates a claim and a related individual application. The flow stores the details that the worker provided in assessment records and in a PDF file, and relates the records and the file to the individual application.

Employer representatives can use the Respond to Claim flow to verify the information in filed claims, modify details and add comments about the changes, and provide additional information.

When an employer representative responds to a claim, the flow creates an individual application and relates it to the claim. The flow captures the representative’s responses in assessment records and in a PDF file, and relates the records and the file to the individual application.

The Benefit Assistance template includes pages and components to run the guided flows. When you build your Experience Cloud site by using the template, injured workers can access the guided flow on the File a Claim page. They can track their claims on the View Claims page.

Employer representatives can also find filed claims on the View Claims page, and they can use the Respond action for the claim and start the guided flow to verify it.

Customize the guided flow components for your workers’ compensation program, or clone them to build your own guided flows for other social insurance programs.

- **[Social Insurance Flows Components](https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_flow_components.htm&release=264.0.0&type=5)**  
    Review the Omnistudio components that Public Sector uses in the social insurance claim flows.
- **[Social Insurance Claim Flows Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_claim_flow_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up social insurance claim flows in Public Sector, complete the prerequisites.
- **[Deploy the Social Insurance Discovery Framework Sample Template](https://help.salesforce.com/s/articleView?id=ind.psc_deploy_social_insurance_sample_template.htm&release=264.0.0&type=5)**  
    Deploy version v1 of the Discovery Framework sample template for social insurance in Public Sector.
- **[Set Up the File a Claim Flow](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_file_claim_flow.htm&release=264.0.0&type=5)**  
    Activate the Integration Procedure and the Omniscript guided flow that injured workers can use to file workers’ compensation claims.
- **[Set Up the Respond to Claim Flow](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_respond_to_claim_flow.htm&release=264.0.0&type=5)**  
    Activate the Integration Procedures and the Omniscript guided flow that employer representatives use to verify claims and provide required information. Configure the custom setting that makes the flow available on your social insurance Experience Cloud site.