---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b7f63a189958e5cfd0048748b8abb7b35b62555ad438bb691c2d8088d165efa
title: Review Extracted Document Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_task_build_review_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_build_review_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0d96fbb802ede6c3893f54a1a1d48dfe994f86c05bd45498f8206eccf7ab361
description: Open a review that a flow created, compare the extracted data with the original document, correct any values, and submit the review so the flow resumes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Review Extracted Document Data

Open a review that a flow created, compare the extracted data with the original document, correct any values, and submit the review so the flow resumes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: IDP add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Document processing features require <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein generative AI</a> turned on in Setup.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: IDP features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

Before you review extracted data, ensure that:

- The Extract Data from Document action in your flow has Human Review Settings turned on. See [Set Up Document Extraction and Routing to Human Review](https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_setup_document_extraction_routing.htm&release=264.0.0&type=5 "Add the Extract Data from Document action to your flow, configure the document and configuration inputs, store the output, and route the extracted data to human review.").
- The flow ran and created a review.

When the Extract Data from Document action has Human Review Settings turned on, the flow pauses and creates a review. You don't need to build a screen flow for reviewers. Reviewers complete the review in the Document Review window, and the flow resumes with the reviewed values when they submit.

1. In the Automation app, select the **Human Reviews** tab.
    
    The All Human Reviews list shows each review's status (New, Completed, or Rejected), review label, document configuration, action, flow label, review ID, creation date, and reviewer.
2. Find the review and select **View**.
    
    The Document Review window opens in a read-only view. The original document appears on the left. The extracted data appears on the right in the **Fields** and **Tables** tabs. Each field shows its confidence percentage. The Fields tab shows how many fields need review.
3. Click **Start Review**.
    
    The extracted values become editable.
4. **Optional:** To change which values you see, click the arrow next to **Mark as Incorrect** and, under Show Outputs, select **To Review** or **All Outputs**.
    
    To Review shows only the low-confidence fields and table rows. All Outputs shows every extracted value.
5. Compare each value with the original document, and edit any value that is incorrect.
    1. To discard your edits and restore the originally extracted values, click the arrow next to **Mark as Incorrect** and select **Reset All Changes**.
    2. To keep your edits and finish later, click **Save Changes**. To close the window without submitting, click **Exit**.
6. When the values are correct, click **Submit**.

The flow resumes and passes the reviewed values to the Completed path.

After the review is submitted, route the reviewed data to records and business processes. See [Route Reviewed Data to Records and Business Processes](https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_route_reviewed_data.htm&release=264.0.0&type=5 "Call the screen flow from the orchestration, branch on review outcomes, and add actions to update records, send notifications, or trigger other processes with the reviewed data.").

#### See Also

- [Create the Autolaunched Flow and Set Up the Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_action_create_autolaunched_flow.htm&release=264.0.0&type=5 "Create and activate the autolaunched flow that you want to be triggered by a screen action. You want to create the autolaunched flow before configuring the screen action because you select the active autolaunched flow when you set up the screen action.")
- [Review Extracted Data Screen Component](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_screencmp_review_extracted_data.htm&release=264.0.0&type=5 "Review and modify data returned by the Extract Data from Document action.")