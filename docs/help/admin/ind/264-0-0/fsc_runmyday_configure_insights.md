---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c06139fc71316460437716db4005668597b05c1c0b732fcbf2c9cf0c08c65d0
title: Configure Run My Day Insight Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_runmyday_configure_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_configure_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b29bd80e6e00a0b6e1225679118819dedc1aa2fdef911e65543000ff72d3059b
description: Add groups, insight cards, and actions to a Run My Day definition to control which prioritized alerts advisors see and what actions they can take.
products:
  - Financial Services
release: "264"
---
# Configure Run My Day Insight Cards

Add groups, insight cards, and actions to a Run My Day definition to control which prioritized alerts advisors see and what actions they can take.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

You must have a Run My Day definition open to the Configure step of the wizard. Each definition supports up to 6 groups, 10 insights per group, and 10 actions per insight.

1. Click **Add Group** to add an insight group to the definition.
    
    Groups organize insight cards by functional area, such as retention, growth, service, and compliance. Group names must be unique within the definition.
2. Click **Add Insight** to add an insight card to the selected group.
3. Enter a name for the insight card.
    
    Each insight card represents a category of alerts. Insight names must be unique within the definition.
4. Select **Flow** as the insight capability type.
    
    The insight capability type determines how the insight card generates its alerts.
5. Select an active autolaunched flow.
    
    The flow evaluates your criteria and creates record alerts for matching records. The flow must be active and autolaunched before you can activate the definition.
    
    If you leave the configuration to activate a flow, close this modal and refresh the page when you return. Then reopen the modal, select the flow, and continue to the next step.
6. Configure whether the insight card is snoozable and dismissible.
    
    When snoozable, advisors can temporarily hide alerts until a date and time they choose. When dismissible, advisors can remove alerts and log a completed activity.
7. Click **Add Action** to add actions to the insight card.
    
    Actions define what advisors can do from an insight row. Each action has a capability type:
    
    - **Prompt Template**: Opens an AI-generated draft, such as an email or call talking points, that the advisor can copy or refine.
    - **Quick Action**: Runs a platform quick action, such as Create Task or Create Opportunity.
    
    Action names must be unique within the definition. Each insight card supports up to 10 actions.
8. Repeat for each group and insight card in your definition.
    
    You need at least one group with at least one configured insight card to proceed to the Activate step.
9. Click **Save & Next** to proceed to the Activate step.
    
    If any referenced flows or prompt templates are inactive, a warning banner appears. You must activate them before you can activate the definition.