---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b1e2a4d20d08ae9698e63d7f1f1bc33d5bda5730b6858a7c38c0e5c94a0c37e
title: Set Up a Custom Flow to Handle Additional Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_custom_quote_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_quote_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edff72b52c404f92f67a996abf107a864ce53efb05b469eda60b882de6513451
description: After you set up a custom object to store the additional quotes for patients from invoices or other expenses, create a custom flow to help your care coordinators include such quotes in budget calculations. Set up the custom flow to meet your unique business needs and preferences and help your home health agency gain flexibility, get greater control, and achieve accurate budgeting and funding.
products:
  - Health
release: "264"
---
# Set Up a Custom Flow to Handle Additional Quotes

After you set up a custom object to store the additional quotes for patients from invoices or other expenses, create a custom flow to help your care coordinators include such quotes in budget calculations. Set up the custom flow to meet your unique business needs and preferences and help your home health agency gain flexibility, get greater control, and achieve accurate budgeting and funding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76020e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76020e66 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76020e66 ">
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Create a custom object to store the information on additional quotes.
- Create an Apex class to transform data from the custom object to the healthcloudext\_\_HomeVisitPatientQuoteDetails Apex class.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note We recommend that you transform the data from the custom object to the healthcloudext\_\_HomeVisitPatientQuoteDetails Apex class. You can also create and use a different Apex class, but make sure that your Apex class includes the quoteId (string), quoteName (string), createdDate (date), quotePrice (decimal), and productNames (list) fields to map and transform the data correctly.

Use these instructions as a reference to help you get started with setting up a basic flow. Include additional elements and resources, if necessary.

1. To get additional quotes, [create a flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).
    
    For more information on each type of element, see [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&type=5&language=en_US) and [Flow Operators](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators.htm&type=5&language=en_US).
2. To use the inputs provided by the care coordinator, on the Budget tab on the Person Account record page, in the flow, create these input variables.
    - quoteStartDate of data type Date
    - quoteEndDate of data type Date
    - accountId of data type Text
3. [Add a Get Records element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_get.htm&type=5&language=en_US) with these values.
    1. Set the custom object that you configured for additional quotes as the data source and set the filter to get all records. Apply filter conditions by using the input variables, if necessary.
    2. Store the results in a record collection variable.
4. Create an Apex-Defined collection output variable named homeVisitPatientQuoteDetails for the healthcloudext\_\_HomeVisitPatientQuoteDetails Apex class.
5. [Add an Apex Action element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_apex_invocable.htm&type=5&language=en_US) with these values.
    
    1. In the Search Actions section, select the Apex class that you set up to transform data from the custom object to the healthcloudext\_\_HomeVisitPatientQuoteDetails Apex class.
    2. Set the record collection variable (from the Get Records element) as the input.
    3. Select **Manually assign variables (advanced)**, and select the **homeVisitPatientQuoteDetails** variable to store the output.
    
    The ID (system-generated), Quote Name, Created Date, Total Cost, and Product Names fields in the custom object are mapped and transformed to the quoteId, quoteName, createdDate, quotePrice, and productNames fields in the healthcloudext\_\_HomeVisitPatientQuoteDetails Apex class, respectively.
6. Save your changes and activate your flow.

The flow is now ready to get additional quotes for the patient.

To help care coordinators get the additional quotes during the budget calculation, integrate the flow with the Home Visit Budget Lightning component.

#### See Also

- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up the Home Health Budget Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_component.htm&type=5&language=en_US)