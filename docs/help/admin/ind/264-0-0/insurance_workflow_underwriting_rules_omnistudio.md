---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8255b59a001904698429cf13523ad5b7e0c2dad41fe7d57e05f3aab58841e8df
title: Workflow (Underwriting) Rules for the Multi Auto Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_workflow_underwriting_rules_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_workflow_underwriting_rules_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 761aca5c4ae1da621d332bfc8da56c07ba1b0e21a1eed171dbfa708034abaadb
description: Multi Auto includes several workflow (underwriting) rules. These get run towards the end of the quoting process by the InsQuoteService:invokeProductRules service. This service is called by an integration procedure in the Auto quote OmniScript and by the Lightning Web Component in the Quote UI.
products:
  - Insurance
release: "264"
---
# Workflow (Underwriting) Rules for the Multi Auto Product Model

Multi Auto includes several workflow (underwriting) rules. These get run towards the end of the quoting process by the InsQuoteService:invokeProductRules service. This service is called by an integration procedure in the Auto quote OmniScript and by the Lightning Web Component in the Quote UI.

Workflow (underwriting) rules are created on the insurance root product spec, on the Rules tab.

Here are the workflow rules we created on Multi Auto:

![The Product Underwriting UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-8f550302-3f18-5c74-aca1-6e74d530caf1-en.png)

You can modify these, delete those you don't want to use, and/or add your own.