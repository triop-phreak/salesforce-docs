---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8db92d85d2141396b5df0601af07ab29ceda84f0f253e9aef4a6c42147eed759
title: Add the Einstein Next Best Action Component to the Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_conversation_intelligence_add_nba_to_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_add_nba_to_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb014e1f8535747fb41128f3fb0181cf61d63e4de213a04d8707fcd8787d86c
description: Add the component to the Voice Call or Messaging Session record page so that support reps see the Next Best Action recommendation.
products:
  - Service Cloud
release: "264"
---
# Add the Einstein Next Best Action Component to the Record Page

Add the component to the Voice Call or Messaging Session record page so that support reps see the Next Best Action recommendation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. To open the Voice Call or Messaging Session record page, from the App Launcher, select **Voice Calls** or **Messaging Sessions**.
2. Click the Setup icon, and then click **Edit Page**.
3. Add the Einstein Next Best Action component to the page.
4. In the Strategy Source field, select **Flow Builder**.
5. Choose the right strategy that consumes the intelligence signals. For example, choose the Recommendation Strategy flow.
    
    If your Recommendation Strategy flow doesn’t appear in the list, verify that you activated the flow.
    
    ![The Voice Call Record Page has the Next Best Action component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/voice_intelligence/voice_nba_in_voicecall_record_page.png)
6. Save the page layout.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip If you see an error stating that the ConversationKey variable is missing or not defined, the Conversation Toolkit component is present on the record page as your Next Best Action component.

To resolve this, complete one of these actions.

- Remove the Conversation Toolkit component from the record page if it isn’t required by another component.
- Add the following variable to your Recommendation Strategy flow.
    - Resource Type: Variable
    - API Name: ConversationKey _(case-sensitive)_
    - Data Type: Text
    - Allow multiple values (collection): false
    - Available for input: true
    - Available for output: false

#### See Also

- [Get Started with Einstein Next Best Action](https://help.salesforce.com/s/articleView?id=platform.nba_implementation_checklist.htm&type=5&language=en_US)
- [General Flow Limits](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5&language=en_US)