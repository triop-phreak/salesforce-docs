---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 317b69754656197f721f8b05f58119d0af1519c60904502179e65d1af60cee33
title: How to Use Business Rules Engine to Preapprove Health Cloud Care Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_hc_prior_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_hc_prior_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f010c63828ad2b653aef5fd432c40011ccb7bd3e89e525dc3e4afc12443506
description: Configure and test the Business Rules Engine features by using a Health Cloud Prior Authorization of Care Requests scenario.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How to Use Business Rules Engine to Preapprove Health Cloud Care Requests

Configure and test the Business Rules Engine features by using a Health Cloud Prior Authorization of Care Requests scenario.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

A Health Cloud customer is looking for an efficient end-to-end authorization process for patients to deliver timely care services. To achieve this, the customer’s authorization coordinator has to:

- Retrieve patient information from Electronic Health Records (EHR)
- Check the need for authorization for the requested services or diagnosis from the payer
- Create and submit authorization requests, with necessary details and documents, to the payer based on the defined requirements.
- Submit and follow up on the approval process with the payer
- Complete the process in a timely manner so that patient care is delivered as planned

Health Cloud’s Utilization Management feature provides the capabilities of centralized and guided workflows with multiple Omnistudio components and Business Rules Engine. It empowers users to easily manage healthcare prior authorization request submissions and reviews.

![Prior Authorization Workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_sg_hc_workflow.png)

Before you begin, make sure that you have these settings and product licenses in your org:

- Health Cloud: Sign up for a [Health Cloud Learning Org](https://www.salesforce.com/form/signup/health-cloud-trial/).
- Business Rules Engine
- Context Service
    - From Setup, in the Quick Find box, enter Context Service Settings, and then select **Context Service Settings**.
    - Enable the **Context Definitions** toggle.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note This guide is based on the Salesforce Summer '24 release.

- **[Create Health Cloud Accounts](https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_accounts.htm&release=264.0.0&type=5)**  
    Before you set up Business Rules Engine features with Health Cloud, create a few accounts with sample data that you can use when you configure the scenario.
- **[Create Plans and Benefits](https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_plans.htm&release=264.0.0&type=5)**  
    Create Member Plans, Purchaser Plans, Coverage Benefits, and Coverage Benefit Items to ensure that the Health Cloud prior authorization workflow accurately reflects the rules and coverage details required to assess user eligibility and calculate benefits. These objects are the data sources for context definition and Business Rules Engine.
- **[Create a Context Definition for Health Cloud Objects](https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_context_definition.htm&release=264.0.0&type=5)**  
    Use Context Definition nodes and attributes to create a context definition for the Health Cloud objects and fields. Then, map the nodes with the corresponding objects, and map the attributes with the corresponding fields.
- **[Create a Decision Matrix for Benefit Service Codes](https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_decision_matrices.htm&release=264.0.0&type=5)**  
    Create a decision matrix to assign the prior authorization required status for the service codes defined in the Health Cloud objects and also for a few undefined ones.
- **[Create an Expression Set for Prior Authorization Determination](https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_expression_set.htm&release=264.0.0&type=5)**  
    Use an expression set to create a rule to determine the prior authorization and member plan status of a service. Add a List Group element in the expression set to fetch the Health Cloud object fields from the context definition that you created earlier. Based on the prior authorization and member plan status, calculate the coverage benefit associated with the service and its approval status.
- **[Add Decision Explainer Messages to Prior Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.bre_hc_add_decision_explainer.htm&release=264.0.0&type=5)**  
    Create expression set message templates where you add the success and failure explanation messages for the elements you want to show the explanations. Then, assign these templates to the respective elements in the Expression Set Builder.
- **[Create a Flow for Prior Authorization Check](https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_flows.htm&release=264.0.0&type=5)**  
    A Salesforce Flow brings the Context Service and Business Rules Engine components on a single platform and helps you run the scenario to experience how these components work together to give the expected results. Create a flow to test the Health Cloud scenario and verify if you're getting the expected results. In this flow, you first add a screen component to capture the user inputs. Then, use the Get Records elements to fetch the Context IDs that you use to hydrate context data. Add a loop element to find the prior authorization and benefit details for each service code. Use a Build Context action element inside the loop to hydrate data from the Member Plan object and its child nodes. Then, add an action element to call the expression set that uses the hydrated data to get the prior authorization check status for each service code and the corresponding coverage benefit details and approval status.
- **[Run Health Care Prior Authorization Check Scenario](https://help.salesforce.com/s/articleView?id=ind.bre_hc_run_scenario.htm&release=264.0.0&type=5)**  
    Run the Health Care Prior Authorization Check flow to execute the Prior Authorization scenario and experience how Business Rules Engine performs calculations and provides the results.