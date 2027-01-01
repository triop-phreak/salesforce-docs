---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68cfa0e4fb69960b146cb024281207cb714c68359a93c1c02a0234edfec1c675
title: Considerations for Caseworker and Provider Collaboration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_provider_site_considerations_org_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_provider_site_considerations_org_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43c748e426cc3938095966a15d71c3363edc25e1ea627007981491d24b9a0c90
description: Review these considerations to help you collaborate effectively with providers to deliver services to constituents in Public Sector.
products:
  - Public Sector
release: "264"
---
# Considerations for Caseworker and Provider Collaboration

Review these considerations to help you collaborate effectively with providers to deliver services to constituents in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- Don’t manually reassign a referral that has been authorized for a provider. The related benefit assignment and account, which are shared with the originally authorized provider, aren’t updated with the new provider’s related records.
    
    To change an authorized provider for a constituent, start a new provider referral guided flow for the new provider. See [Provider Referral Guided Flow](https://help.salesforce.com/s/articleView?id=ind.psc_provider_referral_flow.htm&type=5&language=en_US). Alternatively, manually create another benefit assignment and share it with the new provider.
- Don’t share the benefit assignment in Referral Outbound Source in a referral with multiple providers. If you do, the related benefit disbursements become visible to those providers.
- Only users with the Provider Management Access permission set have read-write access to the Approval Status field in a benefit schedule, so only caseworkers or internal users can approve a benefit schedule. Other users have read-only permission to Approval Status.
- Before authorizing a referral, make sure that you identify a primary representative for every provider, and specify their contact or healthcare provider lookup in the Provider field of the referral. If you specify a healthcare provider, make sure that the Practitioner field on the provider contains a contact who is enabled as a partner user.
- Ask your admin to configure in-app notifications for providers. For example, ask your admin to create a flow that sends notifications when their referral requests are authorized, or when their benefit schedules are approved.

#### See Also

- [Provider Service Delivery Workflow](https://help.salesforce.com/s/articleView?id=ind.psc_provider_service_delivery_workflow.htm&type=5&language=en_US)