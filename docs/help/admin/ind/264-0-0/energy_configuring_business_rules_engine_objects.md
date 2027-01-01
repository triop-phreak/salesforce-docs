---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52b8d2c27aec563669a0f56d596dffd81e4c01b8921f2c10f8679b2558205248
title: Configure Business Rules Engine Objects for Application Approval Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configuring_business_rules_engine_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configuring_business_rules_engine_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88d0d58ef7a9ed4b6514fa0d12d94aef7ea3d9db22dec281ee95dc2fd18fa2c2
description: Business Rules Engine objects automate the approval process workflow by passing program information to decision makers to approve or reject a request.
products:
  - Energy and Utilities
release: "264"
---
# Configure Business Rules Engine Objects for Application Approval Template

Business Rules Engine objects automate the approval process workflow by passing program information to decision makers to approve or reject a request.

In the application approval process template, use a sample decision matrix and expression set to automatically approve or reject applications based on their estimated incentive value, and also to create the right action plan for approved applications. The sample decision matrix, Utilities Application Approval DM stores the estimated incentive value and action plan templates associated with each program. The sample expression set Utilities Application Approval Rule sets the Approval\_Decision variable and Action Plan Template name based on the incentive value of the program.

Configure the business rules components as needed to meet your business requirements.

## See Also

- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US).