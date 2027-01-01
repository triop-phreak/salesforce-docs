---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf83dcc488da3d9671cda3ff16ec0bdefaf8fafff2aaafee08515ce98cfbbe5
title: Investigate and Analyze Pricing API Execution Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_view_pricing_api_execution_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_view_pricing_api_execution_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9c83edde9b771314bc382743e0c625a9726314d2909cdec56fb2ec5ceb30050
description: Open price logs to resolve errors by using the log information in the Revenue Cloud Operations Console app. All headless pricing and pricing API executions, including discovery and pricing procedures performed within an API call, are recorded as pricing logs. This includes successful and unsuccessful executions.
products:
  - Revenue Cloud
release: "264"
---
# Investigate and Analyze Pricing API Execution Logs

Open price logs to resolve errors by using the log information in the Revenue Cloud Operations Console app. All headless pricing and pricing API executions, including discovery and pricing procedures performed within an API call, are recorded as pricing logs. This includes successful and unsuccessful executions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition_rca_only"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106611e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106611e73 ">To view price logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106611e73 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Revenue Cloud Operations Console**.
2. From the list of pricing API executions, find and select the pricing log you want to check.
3. To check the success and failure status of the API, check the Details and the Debug Details tabs.
    
    1. A successful API call shows a **Success** status along with relevant details, such as information about a pricing procedure executed through the API.
    2. A failed call shows an **Error** status along with the reason for the failure and the troubleshooting steps.
    
    - To see the name, status, execution key, API type, and endpoint information about the API, select **Details**.
    - To see the details on each successful line item, the elements involved, and the success status, select **Debug Details**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If you delete an execution log record, it's removed from the Pricing API Execution and Pricing Process Execution objects. However, the API execution details remain available in the Price Waterfall view of the pricing procedure.

#### See Also

- [PricingAPIExecution](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_pricingapiexecution.htm)
- [PricingProcessExecution](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_pricingprocessexecution.htm)