---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16b1d75dd706b67c3264657bb999bc501b5167c6918f83b425c88eb779d899e9
title: Get Help from a Supervisor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_agent_get_help_from_supervisor.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_agent_get_help_from_supervisor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 613ea5291ed6e9f06a034e11b3d7671e867e0d8c6d5e725656aa67bf4acbc1b1
description: While servicing a customer on the phone or in a messaging or chat session, you can have a private conversation with your supervisor to get help and escalate issues. Raise a flag to get their attention, and then have a 2-way messaging conversation with them, or request that they join the conversation with the customer.
products:
  - Service Cloud
release: "264"
---
# Get Help from a Supervisor

While servicing a customer on the phone or in a messaging or chat session, you can have a private conversation with your supervisor to get help and escalate issues. Raise a flag to get their attention, and then have a 2-way messaging conversation with them, or request that they join the conversation with the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note This feature is available for the Voice, Enhanced Messaging, Enhanced Chat and Legacy Chat channels. To use this feature for a legacy chat session, your administrator must first enable it in the chat agent configuration settings. This feature is automatically available for other channels.

1. To raise a flag in Call Controls for calls, the Conversation component for messages, or the interaction pane for chats, click the Flag button (![Flag button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/rn_raise_flag_button.png)), enter a message, and click **Raise**.
    
    ![The flag and whisper component appear in the Call Controls and Conversation component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/rn_agent_exp_whisper.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note If Omni-Channel Fallback Mode is enabled, the Flag button doesn’t appear because it’s not supported in that mode.
    
    Your supervisor is alerted in Command Center for Service, and your flag is added to the Raised Flags widget in their supervisor wallboard.
2. If you no longer need help, you or the supervisor can lower the flag.

The service rep-supervisor conversation is added in real time to the conversation transcript.

#### See Also

- [Chat Agent Configuration Settings](https://help.salesforce.com/articleView?id=live_agent_configuration_settings.htm&language=en_US)