---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fb389bfca7d05052a2911ae147c854b6801b952689cc095f77f5812ab8f5a63
title: Enable Automatic Case Assignment Rules for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_automatic_case_assignment_rules_for_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_automatic_case_assignment_rules_for_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41510486af9ca23faf0e57ff8bb2d6faccce9a00e47df640db3fc29bcbf0d8ba
description: Execute standard case and assignment rules automatically and consistently for all records created via Experience Cloud sites. Automatic assignment eliminates the need for complex custom code or flows to replicate out-of-the-box routing functionality, so you can deliver immediate, accurate, and scalable customer service.
products:
  - Service Cloud
release: "264"
---
# Enable Automatic Case Assignment Rules for Experience Cloud

Execute standard case and assignment rules automatically and consistently for all records created via Experience Cloud sites. Automatic assignment eliminates the need for complex custom code or flows to replicate out-of-the-box routing functionality, so you can deliver immediate, accurate, and scalable customer service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- From Setup, in the Quick Find box, enter Case Assignment Rules and select **Case Assignment Rules**.
- Select the **Apply case assignment rules to cases created via the Community Portal** checkbox.

![The org preference to enable automatic case assignment rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/cases_automatic_case_assignment_org_preference.png)

After you enable the preference, standard case assignment rules execute automatically for cases created via Experience Cloud components by Experience Cloud site members and guest users. This feature is not available for High Volume Customer Portal licenses. The execution of these rules is functionally identical to cases created via Email-to-Case, Web-to-Case, or the standard Salesforce UI.

## Troubleshoot Case Assignment in Experience Cloud

Understand why a case wasn't assigned and make sure that the behavior matches standard Salesforce routing logic.

- **Verify org preference status**: Make sure that the organisation preference for assigning cases automatically for cases created through contact forms is enabled. If this preference is disabled, cases bypass standard routing logic.
- **Check rule application consistency**: The execution of assignment rules for Experience Cloud is functionally identical to standard methods like Email-to-Case or the standard Salesforce UI. If a case isn't assigned, check whether it meets the specific rule criteria defined in your standard assignment rules.
- **Check the Default Case Owner**: If your case assignment rule entries don’t match, and your Default Case Owner (in Support Settings) is an admin, creating the case throws this error: Required fields are missing: \[OwnerId\]. To avoid this error, set your Default Case Owner to a user who isn't an admin.
- **Identify legacy workarounds**: Check for existing custom code or flows previously used to replicate routing. Phase out these workarounds to prevent conflicts with the new standard behavior.
- **Review case origin**: Confirm that the case was created via an Experience Cloud component or contact form. The automatic trigger is implemented specifically for these platform changes.

Successful implementation reduces the time to first agent assignment for cases originating from your Experience Cloud sites.