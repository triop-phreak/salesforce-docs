---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c9d81b46b56b33068f5b0f991ec818ef5463cef793ff5f11c1a617c80c88439
title: Build a Flow with Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_flow_with_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_flow_with_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17e411ad44a58e7cc0beefdbf6d7248270a4f231f349353de62d586ffddd4c8c
description: You can invoke build context, create and execute integration plan to orchestrate integrations.
products:
  - Financial Services
release: "264"
---
# Build a Flow with Invocable Actions

You can invoke build context, create and execute integration plan to orchestrate integrations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong>,&nbsp;<strong>Professional</strong>, and <strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d342753e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d342753e66 ">To run the create integration plan invocable action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d342753e66 ">
              <p>Omnistudio Admin OR Omnistudio User </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Integration Orchestration User,
                Context Service Runtime, Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

Use these invocable actions in the provided sequence to build a Flow to run the logic: 

1. Build a context service invocable action to map context definition ID and context mapping ID with the hydration source in the JSON format.
2. [Create an Integration Plan](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_actions_create_integration_plan.htm).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Each integration plan can have up to 20 integrations.
3. [Run the Integration Plan](http://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_actions_run_integration_plan.htm).

#### See Also

- [_Salesforce Help_: Invoke a Build Context in a Flow](https://help.salesforce.com/s/articleView?id=ind.context_service_invoke_build_context_in_flow.htm&type=5&language=en_US)
- [_Salesforce Developer Documentation_: Create Integration Plan](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_actions_create_integration_plan.htm)
- [_Salesforce Developer Documentation_: Run Integration Plan](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_actions_run_integration_plan.htm)