---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6544ddc90c7768cbdf9de67d4682f9c305cdab3561b3057b6ed72253bbb8827
title: Business Rules Engine in Workflows (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/using_business_rules_engine_in_workflows_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.using_business_rules_engine_in_workflows_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b76fa5da27d1905f4014d3e96e26e4078860493643edbdb48f3f0eab54a3ff34
description: Use Business Rules Engine components and features in your workflows to simplify complex lookups and to automate business decisions. Here's an example of how Business Rules Engine components work with a workflow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Business Rules Engine in Workflows (Example)

Use Business Rules Engine components and features in your workflows to simplify complex lookups and to automate business decisions. Here's an example of how Business Rules Engine components work with a workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example Let's look at a workflow that provides a user with a quote for health insurance.

![Business Rules Engine and workflow integration example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_example_workflow.png)

Here's how the workflow is set up to gather inputs from a user and to return the insurance premium quote to the user:

1. A form in the workflow gathers the user's age, ZIP code, and smoking status.
2. After the user enters the requested details and clicks **Get Quote** on the input form, the workflow passes the user details to the Calculation Service expression set.
3. The expression set calls the Rate Factor decision matrix. The decision matrix looks for and matches the user's age, ZIP code, and smoking status to a row in the matrix, and returns the row's rate factor to the expression set.
4. The next steps in the expression set use the rate factor that the matrix returns and perform further calculations configured in the expression set to derive the quote.
5. The expression set returns the final quote to the workflow, which is then shown to the user.