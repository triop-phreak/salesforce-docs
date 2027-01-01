---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1febfa38b517d64f97146b04ed7542f9792df4cefd2dfac05fba043794227376
title: Flow Templates with Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_flow_calculate_rebate_amounts_and_payouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_flow_calculate_rebate_amounts_and_payouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e13ba451874bb1ca50726c364d3b69601beea9ea4697b9852fea13a1b5c82336
description: Rebate Management comes with Flow templates that help orchestrate rebate calculations. You can configure and use them for your end-to-end rebate calculations and extend the templates as required. The flows trigger the data processing engine definitions to update the aggregate records, and also trigger calculation processes to update the final payout amounts. Admins can schedule the flows at regular intervals.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Flow Templates with Rebate Management

Rebate Management comes with Flow templates that help orchestrate rebate calculations. You can configure and use them for your end-to-end rebate calculations and extend the templates as required. The flows trigger the data processing engine definitions to update the aggregate records, and also trigger calculation processes to update the final payout amounts. Admins can schedule the flows at regular intervals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Manage Flow Templates

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_important.png)

Important We recommend that you use the Rebate Orchestration Flow 2 template to orchestrate rebate payout calculations. This flow template is simpler, better performing, and more scalable than the Rebate Orchestration Flow template. You can clone and use the Rebate Orchestration Flow 2 template as is for end-to-end rebate calculations, or extend and customize it to suit your business needs. See [Rebate Orchestration Flow 2](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_orchestration_flow_2.htm&release=264.0.0&type=5 "Rebate Management includes a simpler and more scalable orchestration flow called Rebate Orchestration Flow 2. Just like the Rebate Orchestration Flow, this flow automates rebate records aggregation, calculation of rebate amounts, and payout processing. This flow includes a Calculate Rebate Payout for All Periods batch job that calculates the rebate payouts for aggregate records of all periods. The last execution date of the batch job is used to determine which aggregate records are used to calculate the rebate amounts and generate payouts. After payouts are successfully generated, a Data Processing Engine job closes the payout periods. This flow includes the other flows as subflows.").

It’s recommended that you clone the flow templates available with Rebate Management and run your cloned flows instead of the predefined flows. As and when the flow templates are updated in later releases, you can choose to update your cloned flows without affecting any current rebate calculation runs.

When you clone a template, the cloned template can be customized and then activated for rebate processing. You can also choose to create a flow from scratch, and add the required flow actions and data processing engine definitions to it. Activate the flow to save your customizations.

![A list view showing all predefined flows that come with Rebate Management.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/flow_templates_with_rebate_management_1.png)

## Additional Learning Resources for Flow Builder

Check out these resources to learn how to best use Flow Builder.

 
| Resource | Information Available |
| --- | --- |
| [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US) | A topic that helps you get familiar with the Flow Builder’s requirements and user interface. |
| [Flow Concepts](https://help.salesforce.com/s/articleView?id=sf.flow_concepts.htm&language=en_US) | Information about what a flow is made of and how it’s different from workflow rules. |
| [Build a Simple Flow](https://trailhead.salesforce.com/en/content/learn/projects/build-a-simple-flow?trail_id=automate_business_processes) | A Trailhead project that helps you use the Flow Builder. |
| [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US) | A task topic on how to run data processing engine definitions with flows. |
| [Flow Best Practices](https://help.salesforce.com/s/articleView?id=platform.flow_prep_bestpractices.htm&type=5&language=en_US) | Information about how to improve your experience in building and managing flows. |
| [Troubleshoot Flows](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_email.htm&type=5&language=en_US) | Information about how to resolve issues with flows. |

- **[Rebate Orchestration Flow](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_orchestration_flow.htm&release=264.0.0&type=5)**  
    Run the Rebate Orchestration Flow to calculate rebate amounts and process payouts. It includes other predefined Rebate flows as subflows. The flow searches for data processing engine definitions with Process Type as Rebates and triggers the aggregation of data. Then, the flow runs the calculation process to generate member payout amounts.
- **[Rebate Orchestration Flow 2](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_orchestration_flow_2.htm&release=264.0.0&type=5)**  
    Rebate Management includes a simpler and more scalable orchestration flow called Rebate Orchestration Flow 2. Just like the Rebate Orchestration Flow, this flow automates rebate records aggregation, calculation of rebate amounts, and payout processing. This flow includes a Calculate Rebate Payout for All Periods batch job that calculates the rebate payouts for aggregate records of all periods. The last execution date of the batch job is used to determine which aggregate records are used to calculate the rebate amounts and generate payouts. After payouts are successfully generated, a Data Processing Engine job closes the payout periods. This flow includes the other flows as subflows.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)