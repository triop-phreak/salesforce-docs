---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c0528a9ace73d8678a10f3bf188de86e5fa400b69c3d6b8a17ece17d0f5e4a2
title: Configure Steps for Future Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_steps_for_future_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_steps_for_future_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 590152a82a7eb20bf979b5bae55d873b2d11f59b84575fd0e7e6bf16db9a0301
description: Fulfillment designers can configure the steps to be executed at a future date and time. They can set a delay for the execution of steps based on the start date of the source line item, the execution time of the previous steps, or a custom date based on a context definition field.
products:
  - Revenue Cloud
release: "264"
---
# Configure Steps for Future Execution

Fulfillment designers can configure the steps to be executed at a future date and time. They can set a delay for the execution of steps based on the start date of the source line item, the execution time of the previous steps, or a custom date based on a context definition field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55972e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55972e61 ">To configure the steps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55972e61 ">
              <p>Fulfillment Designer </p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To schedule steps , enable Future-Dated Steps on the Dynamic Revenue Orchestrator Settings page. If this feature isn’t enabled, the Execution Schedule section doesn’t appear on the Fulfillment Definition Steps page.

1. Create a workspace or select a workspace from the Recently Viewed section.
2. Create the Fulfillment Step Group, add a step, and enter the details.
    
    See [Define Orchestration Plan Components](https://help.salesforce.com/s/articleView?id=ind.dro_define_orchestration_components.htm&release=264.0.0&type=5 "Create and organize fulfillment steps, their dependencies, and fulfillment processes in fulfillment workspaces.").
3. To edit a step, select **Edit** from the dropdown.
4. Select the execution schedule
    
    |  |  |
    | --- | --- |
    | Source Line Start Date | To schedule the execution based on the start date of the source. |
    | Previous Steps Execution Date | To schedule the execution based on the execution date of the previous steps. |
    | Custom Date | To schedule the execution based on a custom date defined in the associated context definition. |
5. To set a delay depending on the specified execution schedule, select the delay unit, and enter a positive number as the delay value.
    
    ![step delay value and unit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_delay_unit_and_value.png)
6. Save your work.

- **[View Step Status and Details](https://help.salesforce.com/s/articleView?id=ind.dro_step_status.htm&release=264.0.0&type=5)**  
    After you submit the order to DRO, go to Fulfillment Lines and select **View Fulfillment Plan** to view the step status, details, and dependencies.
- **[Configure Context Definition Fields for Future Dated Fulfillment Steps](https://help.salesforce.com/s/articleView?id=ind.dro_configure_context_for_custom_dates.htm&release=264.0.0&type=5)**  
    You can configure the execution of steps in your orchestration plan based on custom dates that correspond to date or datetime tags in context definition.
- **[Use Custom Dates To Schedule Fulfillment Steps](https://help.salesforce.com/s/articleView?id=ind.dro_custom_dates_for_fds.htm&release=264.0.0&type=5)**  
    Configure the execution of steps in your orchestration plan based on custom dates that correspond to date or datetime tags in context definition. For example, you can map a custom context tag to a custom field to activate a service on a date requested by the customer.