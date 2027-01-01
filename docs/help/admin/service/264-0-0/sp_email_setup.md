---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4df93e00ae013a3ee7027ed00aa52fe8ce5b9fb71181b08a9311d8fbbc8ffda9
title: Set Up the Draft Service Plan Email Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_email_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_email_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca27487aaef3d655226bffb9c33c8c9d04ecacbcb69d4c322b0554c0f92dca3
description: Set up the Draft Service Plan Email prompt template to draft email updates for in-progress cases with service plans.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up the Draft Service Plan Email Prompt Template

Set up the Draft Service Plan Email prompt template to draft email updates for in-progress cases with service plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30736e63">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30736e63 ">To create and configure the Draft Service Plan Email prompt template:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30736e63 ">
                <p>Agentforce Default Admin permission set</p>
                <p>AND</p>
                <p>Customize Application OR System
                  Admin</p>
                <p>AND</p>
                <p>Einstein Service Email Assistant User permission set</p>
                <p>AND</p>
                <p>Prompt
                  Template Manager permission set</p>
                <p style="margin-bottom:0;">AND</p>
                <p style="margin-bottom:0;">Service Planner Builder permission set</p>
              </td>

            </tr>
          </tbody>
        </table>

You can setup the Draft Service Plan Email prompt template to have service reps draft Case progress updates that includes information from the service plan.

Setup of this prompt template is optional. The prompt template is available in Prompt Builder and is ready to use as is or you can modify it for your needs. The template contains a data action that automatically adds this information into the draft email:

- A summary of the issue.
- The completed steps.
- The next steps for the case.

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Under All Prompt Templates, select **Draft Service Plan Email**.
    
    You’re redirected to the Prompt Template workspace.
3. From the workspace, click **Save as a New Template**.
4. From the Save As a New Template window, name the template Draft Service Plan Email. This is a suggested name. You can modify the name to your preferences.
5. Click **Save As**.
6. **Optional**: From the prompt editor, customize the template to fit your needs. Customization tips are provided below.
7. From the workspace, click **Activate**. If you customized the template, click **Save** and then click **Activate**.
8. Assign your service reps the Einstein Service Email Assistant User and Prompt Template User permission sets. The Service Planner User (agent user) doesn’t require additional permissions.

When your setup is complete, the Draft Service Plan Email prompt template is accessible in the Email tab of the Case feed using the Draft with AI feature. In order draft an email with service plan information, at least on step in the plan must be marked as complete.

![Draft service plan email example click path](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_email_select.png)

![Example service plan email draft](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_email_setup_example.png)

## Tips for Customizing the Prompt Template

Customizing the template is based on your company’s needs. For example, you can edit the template to:

- Request additional information from the customer based on if the service plan
- Send a closing resolution email outlining the issue and resolution steps from the service plan

In addition to the information from the service plan included in the draft email, you can edit the template to include more data from merge fields, flows, and Apex classes. Editing the template allows you to personalize service plan emails with details such as:

- Order and shipping details to keep customers informed
- Contact instructions for postcase support
- Links to help articles or FAQs for self-service options
- Tips for preventing similar issues in the future
- Expected resolution timelines for better transparency
- Suggestions for additional services or products
- A customer satisfaction survey link to gather feedback

#### See Also

- [_Salesforce Help_: Best Practices for Building Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_best_practices.htm&language=en_US)