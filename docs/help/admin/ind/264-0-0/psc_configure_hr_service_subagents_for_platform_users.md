---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf6c560a82f142858042e9c082501403bf352a252a40c99b0eb1bb63e1b96b0
title: Configure HR Service Subagents for Platform Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_hr_service_subagents_for_platform_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_hr_service_subagents_for_platform_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 664000440ae4887931a4d5397c5b388107fb70d4b618013c1a1cd3b99107b697
description: Set up HR Service subagents for platform users by following the same setup steps that apply to unified employees. No separate Setup preference is required.
products:
  - Public Sector
release: "264"
---
# Configure HR Service Subagents for Platform Users

Set up HR Service subagents for platform users by following the same setup steps that apply to unified employees. No separate Setup preference is required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The HR Service subagent setup steps are the same for unified employees and for platform users on the Employee Experience portal. After you complete the standard HR Service setup, platform users can access the subagents from the portal, Slack, or Microsoft Teams.

1. Set up HR Service subagents.
    
    For setup steps, see [Support Employees with HR Service](https://help.salesforce.com/s/articleView?id=service.es_employee_service_for_enhanced_employee_support_experience.htm&type=5&language=en_US).
2. Confirm that each `Employee2` record has the `UserId` lookup field populated with the corresponding platform user record.
3. (Optional) Configure Slack or Microsoft Teams to let employees access subagents from those channels.

#### See Also

- [Support Employees with HR Service](https://help.salesforce.com/s/articleView?id=service.es_employee_service_for_enhanced_employee_support_experience.htm&type=5&language=en_US)