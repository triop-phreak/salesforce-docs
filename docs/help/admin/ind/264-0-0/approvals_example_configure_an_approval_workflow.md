---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 652b7ebc0850f9699edcc6bf1adc6da1c6c3d4b2f8bf083dcc73c29f15d29fb2
title: "Example: Configure an Approval Workflow"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_example_configure_an_approval_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63b45ef362bde9e02bd735637578a871abe1a10009fb7413eca14b35c4c7ce4e
description: Let’s build a complete approval workflow to determine the approvals required on a quote’s discounts, implementing both Smart Approvals and Dynamic Approval Notifications.
products:
  - Revenue Cloud
release: "264"
---
# Example: Configure an Approval Workflow

Let’s build a complete approval workflow to determine the approvals required on a quote’s discounts, implementing both Smart Approvals and Dynamic Approval Notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103208e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103208e71 ">To configure approval workflows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103208e71 ">Approval Designer</td>

          </tr>
        </tbody>
      </table>

To demonstrate this, we'll use an example of a vendor who sells products that require quotes. This vendor offers discounts and, to ensure approvals are applied efficiently, sets the following conditions:

 
| discount value | approval level |
| --- | --- |
| Up to 25% | No approval necessary |
| Over 25% | Approval necessary |
| Over 50% | Second level of approval necessary |

To ensure our approval process works seamlessly, you must first configure the approvers. This involves mapping them to their correct personas and assigning the corresponding permissions to control their access and actions. See [Advanced Approvals Personas and Permissions](https://help.salesforce.com/s/articleView?id=ind.approvals_personas.htm&language=en_US) for more information.

Here are the steps you must follow to configure an approval workflow.

1. [Create the Get Quote Record Flow](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5)
2. [Create a Discount Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5)
3. [Make Decisions for Your Discount](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5 "Decision elements are used to evaluate conditions and route the workflow down different paths. For example, a designer can configure a Decision element to check if a business rule is met, such as a discount exceeding a certain discount percentage. Based on the outcome, the approval workflow will be routed to the next step or stop the process by routing it to a default outcome.")
4. [Create an Approval Stage](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5 "Approval Steps are used to assign a request to a specific user or queue and can require the approver to complete a specific action. For example, following an outcome from a Decision element (like a discount exceeding a certain percentage), a designer can add an Approval Step to route the request to a manager where they can approve or reject the record.")

## Create the Get Quote Record Flow

1. From Setup, find and select **Flows**.
2. Select **New Flow**.
3. Select **Autolaunched Flow (No Trigger)**.
4. Create a variable to store the quote record that we will fetch based on the ID provided as input.
    1. Click ![Resource icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_new_resource_icon.png)and select **New Resource**.
    2. Specify these details.
        
        - Resource Type: Variable
        - API Name: FetchedQuoteRecord
        - Description: Store the quote record that fetches the quote ID
        - Data Type: Record
        - Object: Quote
        - Select **Available for output**.
    3. Click **Done**.
5. Create another variable to receive the quote ID as input.
    
    1. Resource Type: Variable
    2. API Name: InputQuoteID
    3. Description: Receive the quote ID as input
    4. Data Type: Text
    5. Select **Available for output**.
    6. Click **Done**.
    
    ![Create new resource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_new_resource.png)
6. Now, on your Flow Builder canvas, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_add_element_icon.png)and select the Get Records element to get the quote record details.
7. Specify these details.
    1. Label: Get the Complete Record
    2. Click Tab to autopopulate the API Name. Or provide an API name that’s similar to your label.
    3. Object: Quote
8. Then, set a condition to filter quote records.
    1. Condition Requirements: All Conditions Are Met (AND)
    2. Set Quote ID under Record Fields as the resource.
    3. Operator: Equals
    4. Value: InputQuoteID
9. Then, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_add_element_icon.png) to add the Assignment element to get the fetched quote record and assign it to the fetched quote record variable.
10. Specify these details.
    1. Label: Assign the Fetched Record
    2. Click Tab to autopopulate the API Name. Or provide an API name that’s similar to your label.
11. Set the variable values.
    1. Variable: FetchedQuoteRecord
    2. Operator: Equals
    3. Value: Quote from Get the Complete Record
12. Save your flow as **Fetch Quote Details** and activate it.
    
    Your flow should look like this.
    
    ![Create quote flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_get_quote_flow.png)

## Create a Discount Approval Workflow

1. From Setup, find and select **Flows**.
2. Select **New Flow**.
3. Select **Autolaunched Flow Approval Process (No Trigger)**.
4. Click ![Resource icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_new_resource_icon.png)and and verify that you see these predefined variables..
    
    - recordId - Represents the submitted approval record
    - submitter - Represents the user who submitted the approval
    - submitterComments - Represents the comments provided by the submitter
    
    If you don’t see these predefined variables, verify if you’ve selected the right automation flow - **Autolaunched Flow Approval Process (No Trigger)**.
5. Now, on your Flow Builder canvas, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_add_element_icon.png)and select the Stage element to invoke the fetch the quote record.
6. Specify these details.
    1. Label: Get quote record
    2. Click Tab to autopopulate the API Name. Or provide an API name that’s similar to your label.
    3. Condition: When all steps have been marked Completed, the state is marked Completed
7. In the Get quote record element, click **\+ Add Step**.
8. Select **Background Step** and specify these details.
    1. Label: Get quote record for record id
    2. Click Tab to autopopulate the API Name. Or provide an API name that’s similar to your label.
    3. Condition: When the stage starts, the step starts
9. Under the Select an Action to Run section, select the flow you created in the previous step.
    
    1. Action: Fetch Quote Details
    2. InputQuoteID: recordId
    
    Your background step should look like this.
    
    ![Background step](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_background_step.png)

## Make Decisions for Your Discount

Decision elements are used to evaluate conditions and route the workflow down different paths. For example, a designer can configure a Decision element to check if a business rule is met, such as a discount exceeding a certain discount percentage. Based on the outcome, the approval workflow will be routed to the next step or stop the process by routing it to a default outcome.

1. On the same flow, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_add_element_icon.png) and select the Decision element.
2. Enter **If quote discount is greater than 25** as the label.
3. Next, set your outcomes.
4. Specify these details under **New Outcome**.
    
    1. Outcome Label: Discount > 25
    2. Condition Requirements to Execute Outcome: All Condition Are Met (AND)
    3. Resource: Get quote record > Get quote record for record id > Outputs > FetchedQuoteRecord > Discount
    4. Operator: Greater Than
    5. Value: 25
    
    Your outcome should look like this.
    
    ![Outcome](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_outcomes.png)

## Create an Approval Stage

Approval Steps are used to assign a request to a specific user or queue and can require the approver to complete a specific action. For example, following an outcome from a Decision element (like a discount exceeding a certain percentage), a designer can add an Approval Step to route the request to a manager where they can approve or reject the record.

1. On the same flow, after the **Discount > 25** outcome, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_add_element_icon.png)to another Stage element.
2. Specify these details.
    1. Label: Send for approval
    2. Click Tab to autopopulate the API Name. Or provide an API name that’s similar to your label.
    3. Condition: When all steps have been marked Completed, the state is marked Completed
3. In the Send for approval element, click **\+ Add Step**.
4. Select **Approval Step** and specify these details.
    1. Label: Approval discount greater than 25
    2. Click Tab to autopopulate the API Name. Or provide an API name that’s similar to your label.
    3. Condition: When the stage starts, the step starts
5. Under the Select an Action to Run section, select the **Evaluate Approval Requests** action.
6. Assign an approver by selecting the Approver Type as **User** and providing the user’s name. Users see this option only if they’ve enabled the **Enable email approval response** setting. Also, users must use recognizable keywords such as Approve or Reject, for the response to be processed.
7. Under the Select the Record to Approve, specify these details.
    1. Record: recordId
    2. Optionally, select **Use Smart Approvals** to set automatic approvals.
8. Finally, if you’ve set [serial or parallel approvals](https://help.salesforce.com/s/articleView?id=ind.approvals_types_of_approvals.htm&language=en_US), provide a chain name to ensure approvers can provide the approval sequentially or simultaneously.
9. To complete the workflow, add [another Decision element](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5 "Decision elements are used to evaluate conditions and route the workflow down different paths. For example, a designer can configure a Decision element to check if a business rule is met, such as a discount exceeding a certain discount percentage. Based on the outcome, the approval workflow will be routed to the next step or stop the process by routing it to a default outcome.") under the Send for approval Stage element to set outcomes if the discount is greater than 50%.
10. Add a final [approval stage element with an approval step](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&release=264.0.0&type=5 "Approval Steps are used to assign a request to a specific user or queue and can require the approver to complete a specific action. For example, following an outcome from a Decision element (like a discount exceeding a certain percentage), a designer can add an Approval Step to route the request to a manager where they can approve or reject the record."), assigning it to the appropriate approver. Inside this step, set the completion condition to **When the assigned user has completed the action, the step is marked Completed**.
    
    ![Approval Step](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_approval_step.png)

Finally, save the flow with the name **Discount Threshold Approval**; this exact name is essential as the integration layer will use it to invoke the flow.