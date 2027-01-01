---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d0e8e7c1fc93d62a8de396beac55dac08de0e35e7c25c5b42031d49d8102dd5
title: Store Screen Pop Instructions in a Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_variable_for_screen_pop_instructions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_variable_for_screen_pop_instructions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af21f1f5fe6879393d0948880e0c74e2039fce6429e6a6bd9823b8c242025647
description: If you add multiple Add Screen Pop actions to a flow, define a collection variable to aggregate and store all screen pop instructions. By storing all instructions in a variable, you don’t have to worry about the order in which the Add Screen Pop actions are added to the flow.
products:
  - Service Cloud
release: "264"
---
# Store Screen Pop Instructions in a Variable

If you add multiple Add Screen Pop actions to a flow, define a collection variable to aggregate and store all screen pop instructions. By storing all instructions in a variable, you don’t have to worry about the order in which the Add Screen Pop actions are added to the flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To understand why order is important if you don’t use a variable, consider this scenario. You create a flow that passes the output of Screen Pop 1 to Screen Pop 2, and then passes the output of Screen Pop 2 to the Route Work action. If you reorder the Add Screen Pop actions, you must change the input screen pop instructions for each of them.

1. Define a variable to store the Add Screen Pop action’s instructions.
    1. In the Toolbox, select the Manager tab.
    2. Click **New Resource**.
    3. In Resource Type, select **Variable**.
    4. Enter the API name and, optionally, a description.
    5. In Data Type, select **Record**.
    6. Select the **Allow multiple values (collection)** checkbox.
    7. In Object, select **Pending Service Routing Interaction Information**.
        
        ![The Screen Pop variable has Record data type, allows multiple values, and is based on the Pending Service Routing Interaction Information object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_flow_screenpop_instructions_variable.png)
    8. Click **Done**.
        
        The variable appears under Record Collection Variables in the Manager tab of Toolbox.
        
        ![The variable appears under the Record Collection Variables section in the Manager tab of the Toolbox.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_flow_screenpop_instructions_variable_defined.png)
2. Use the variable to store the first Add Screen Pop action’s output. Use the variable as input and output for all subsequent Add Screen Pop actions in the flow.
    1. Edit the Add Screen Pop action.
    2. To provide the screen pop instructions stored in the variable as input, under Set Input Variables, select this variable in the Set Collection Variable field.
        
        ![The variable is set as the input for the second Add Screen Pop action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_flow_screenpop_input_variable.png)
    3. To write the results of the Add Screen Pop action as output to the variable, expand Advanced, select **Manually assign variables**. Then select the variable in the Screen Pop Collection Variable field.
        
        ![Write the second Add Screen Pop action's output to the variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_flow_screenpop_output_variable.png)
3. Pass the screen pop instructions from the variable to the Route Work action.
    1. Edit the Route Work action.
    2. In the Set Additional Input Values, select the variable in the Screen Pop Collection Variable field.
        
        ![Set the Route Work action's input to the variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_flow_routework_output_variable.png)
4. Save the flow.