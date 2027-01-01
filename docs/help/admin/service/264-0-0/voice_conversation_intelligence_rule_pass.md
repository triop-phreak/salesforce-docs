---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4b0cf19dfb1e33126749836a0df5979de7dd7d88f067c287fa3a0c64cf78347
title: Pass the Rule Name as Input to a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_conversation_intelligence_rule_pass.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_rule_pass.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 190c1e1c8037029e62842f53a6a4683fbd6d30beb0000165f9c614915f5788e6
description: To pass a list of keywords to a Next Best Action or autolaunched flow, add an input variable that stores the Conversation Intelligence rule developer name. To use the keywords in a flow, add the input variable to the flow.
products:
  - Service Cloud
release: "264"
---
# Pass the Rule Name as Input to a Flow

To pass a list of keywords to a Next Best Action or autolaunched flow, add an input variable that stores the Conversation Intelligence rule developer name. To use the keywords in a flow, add the input variable to the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. To enable a rule to be passed as an input variable, under Setup, go to Release Updates, and then click **Get Started** for the Pass the Conversation Intelligence Rule Name as Input to a Flow release update.
    
    ![The Pass the Conversation Intelligence Rule Name as Input to a Flow release update appears in the list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/voice_intelligence/voice_release_update_intelligence_rule.png)
2. In the flow, create an input variable that stores the rule that uses the keywords.
    1. In API Name, enter ruleDevName. The value must use this API name.
    2. In Data Type, select **Text**.
    3. Select **Available for input**.
        
        ![The rule input variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/voice_intelligence/voice_con_intelligence_devrulename_variable.png)
3. Save the flow.

#### See Also

- [_Trailhead_: Learn About Flow Variables](https://trailhead.salesforce.com/content/learn/modules/flow-basics/learn-about-flow-variables)
- [Create the Recommendation Strategy Flow for Next Best Action](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_recommendation_strategy_create.htm&release=264.0.0&type=5 "To determine how and when to present the Einstein Next Best Action recommendation on a Lightning page, create a Recommendation Strategy flow with Flow Builder. In the flow, use the keywords or signals to show the right recommendations.")