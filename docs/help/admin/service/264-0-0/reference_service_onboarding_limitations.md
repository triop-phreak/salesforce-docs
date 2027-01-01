---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6b4fe2436f9d1f114654d6a01ad43e537b175c88da8e4378a766017643b44f
title: Limitations and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reference_service_onboarding_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reference_service_onboarding_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48ab0727c15ef89f3f7b8019e6df69786c50d4bc9dc3c09f20bc488100fbd416
description: Before you start using Service Onboarding with AI, review its limitations.
products:
  - Service Cloud
release: "264"
---
# Limitations and Considerations

Before you start using Service Onboarding with AI, review its limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support features in Service Cloud.">View supported editions</a>.</td></tr></tbody></table>

- Supported Features : This beta release supports these core Service Cloud features:
    - Email-to-Case and Web-to-Case
    - Queues and business hours
    - Auto-response rules
    - Knowledge
    - SLAs (requires Entitlement Management)

- Unsupported Channels: Live chat, voice, and other real-time channels are not supported by Service Onboarding with AI.

- Email Address Verification: Email routing and automatic replies don't work until you verify your support and reply-from email addresses in Salesforce.

- Manual Setup Tasks: When setup finishes, the final implementation report lists a few tasks that you complete yourself, such as verifying email addresses and adding users to queues. Complete these tasks so that your configuration works as expected.