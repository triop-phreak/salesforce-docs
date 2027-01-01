---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50eb2dbb144ce99abc345f238d4435a511d16d02bddf96ffecc6a360bc6b671e
title: InsPolicyTermsService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicytermsservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faa14ef5d5a202fc493a0da4bdd110ca7d9c7ac0ac9cd99ec3326574a731bdb6
description: Track the financial status of policy terms for claims with the help of the policy term service methods.
products:
  - Insurance
release: "264"
---
# InsPolicyTermsService Methods

Track the financial status of policy terms for claims with the help of the policy term service methods.

- **[InsPolicyTermsService:getCurrentStanding](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservicegetcurrentstanding_638455.htm&release=264.0.0&type=5)**  
    Use this service to get a list of amounts that represent the current standing of the policy terms associated with a policy or a claim.
- **[InsPolicyTermsService: process](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice__process.htm&release=264.0.0&type=5)**  
    This service retrieves policy terms and calls the policy term's corresponding **Attribute Class** to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.