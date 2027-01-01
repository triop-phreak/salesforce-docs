---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dda6566d6c432a9546ad35a47bac614c1463910c49c42b1877075a1d7701294f
title: Rule-Based Auto-Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_define_custom_logic_auto_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_define_custom_logic_auto_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3efce6a2ea360f602b5fc7a9b3e066965e2f99581e556c76992db03e5d36b84f
description: Set your own rules and conditions on specific fields for auto-approving resubmissions. Compare the current submission’s record details against the previously submitted record so that only significant changes require manual review.
products:
  - Revenue Cloud
release: "264"
---
# Rule-Based Auto-Approvals

Set your own rules and conditions on specific fields for auto-approving resubmissions. Compare the current submission’s record details against the previously submitted record so that only significant changes require manual review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d86849e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86849e69 ">To configure the properties of an approval step in a workflow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86849e69 ">
              <p>Approval Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you have an approval workflow with at least one stage and an approval step.

To determine whether an approval step can skip manual review during resubmission, use a custom autolaunched flow. You can invoke the flow from a background step that precedes the target approval step in your workflow.

In your custom flow, use an Apex action to retrieve the previously submitted record’s data and compare it with the current submission. This data serves as reference to help you create your own evaluation logic for auto-approvals. The evaluation must provide a boolean outcome that the target approval step uses to execute the auto-approval decision.

## Create an Apex Class for the Apex Action to Retrieve and Evaluate Data

1. From Setup, find and select **Apex Classes**.
2. Click **New**.
3. In the class editor, enter the sample Apex code, and customize it per your requirements.

```
// This is wrapper class to get getPreviousRelaRecDetails results
public class ApprovalPreviousRelatedRecordDetails {
    
    static final String ACTION_NAME = 'getPreviousRelaRecDetails';
    static final String ACTION_INPUT_PARAM_FOI_ID = 'flowOrchestrationInstanceId';
    static final String ACTION_INPUT_PARAM_STEP_API_NAMES = 'stepApiNamesList';
    static final String ACTION_OUTPUT_PARAM_PREVIOUS_RECORD_DETAILS = 'previousRelatedRecordDetails';
        
    @InvocableMethod(label='Get Previous Related Record Details' description='Gets the related record details submitted for approval prior to the current approval submission, which is required for approval steps that use custom logic for auto-approvals.')
    // This method gets the previous related record details for the passed flow orchestration instance ID and the step api names.
    public static List<List<SObject>> getPreviousRelaRecDetails(List<FlowInputs> flowInputs) {
        List<List<SObject>> response = new List<List<SObject>>();
        List<SObject> allPreviousRelatedRecordDetails = new List<SObject>();

        // Set the action as the getPreviousRelaRecDetails which fetches related record details from the previous submission. 
        Invocable.Action action = Invocable.Action.createStandardAction(ACTION_NAME);
        action.setInvocationParameter(ACTION_INPUT_PARAM_FOI_ID, flowInputs[0].flowOrchestrationInstanceId);
        action.setInvocationParameter(ACTION_INPUT_PARAM_STEP_API_NAMES, flowInputs[0].stepApiNamesList);

        // Run the invocable action.
        List<Invocable.Action.Result> results = action.invoke();

        // Get all the previous related record details. They are retrieved in the same order as the order of the input step API names.
        if (results.size() > 0 && results[0].isSuccess()) {
            allPreviousRelatedRecordDetails = (List<SObject>) results[0].getOutputParameters().get(ACTION_OUTPUT_PARAM_PREVIOUS_RECORD_DETAILS);
            response.add(allPreviousRelatedRecordDetails);
        } else if (!results[0].isSuccess()){
            // If there are no results returned, consider it as a failure.
            // Based upon the use case, this can also be success with 0 records.
            for(Invocable.Action.Error error : results[0].getErrors()) {
                // throw new InvocableActionException(error.getMessage());
            }
        }
        return response;
    }
    
    // This inner class sets invocable action input variables
    public class FlowInputs {
        @InvocableVariable
        public String flowOrchestrationInstanceId;

        @InvocableVariable(required=false)
        public List<String> stepApiNamesList;
        
    }
    
    // This inner class is to handle any invocable action related exceptions
    public class InvocableActionException extends Exception {
   // Add your custom logic here.
    }
}
```

Create an autolaunched flow that uses the Apex action to retrieve the previous submitted record details for your custom evaluations. You can configure your evaluation conditions either in this flow or in the approval workflow by using variables.

## Configure Your Approval Workflow

Invoke your custom flow from a background step that precedes the target approval step in your approval workflow.

1. From Setup, find and select **Flows**.
2. Open the flow that you use for managing approvals.
3. In the stage with the target approval step, click **\+ Add Step**.
4. Select **Background Step** and specify these details.
    1. Enter a name, an API name, and a description.
    2. Select a condition.
    3. Under the Select an Action to Run section, select the custom flow that you created.
    4. For Select Who to Run the Action as, select **Automated Process User** as the user type.
5. Go to the target approval and specify these details.
    1. If your background step precedes the target approval step within the same stage, select **When another step is marked Complete, the step starts** as the condition.
    2. For Step API Name, enter the name of the background step that runs your custom flow.
    3. Select **Set custom logic for auto-approvals**.
    4. For Auto-Approve Step, specify the boolean output from your custom evaluations.
6. Save and activate your flow.