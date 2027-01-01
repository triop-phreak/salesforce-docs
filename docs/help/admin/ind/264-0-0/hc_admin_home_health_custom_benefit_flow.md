---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae8898f261b4bb251b202db34055135d29569fc38206a8c157726296bb6d9487
title: Set Up a Custom Flow to Handle Additional Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_custom_benefit_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_benefit_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28e1c63f1adc3e83d12911c8baf7e1a24e556c178634e217b6a317f9861adfd7
description: After you set up a custom object to store the additional benefits of patients from invoices or other expenses, create a custom flow to help your care coordinators include such benefits in budget calculations. Set up the custom flow to suit your unique business needs and preferences and help your home health agency gain flexibility, get greater control, and achieve accurate budgeting and funding.
products:
  - Health
release: "264"
---
# Set Up a Custom Flow to Handle Additional Benefits

After you set up a custom object to store the additional benefits of patients from invoices or other expenses, create a custom flow to help your care coordinators include such benefits in budget calculations. Set up the custom flow to suit your unique business needs and preferences and help your home health agency gain flexibility, get greater control, and achieve accurate budgeting and funding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240577e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240577e66 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240577e66 ">
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite: Create a custom object to store the information about additional benefits.

Use these instructions as a reference to help you get started with setting up a basic flow. Include additional elements and resources, if necessary.

1. To get additional benefits, [create a flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).
    
    For more information on each type of element, see [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&type=5&language=en_US) and [Flow Operators](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators.htm&type=5&language=en_US).
2. To use the inputs provided by the care coordinator, on the Budget tab on the Person Account record page, in the flow, create these input variables.
    - benefitStartDate of data type Date
    - benefitEndDate of data type Date
    - memberPlanIdList of data type Text. Set the variable as a collection.
    - accountId of data type Text
3. [Add a Get Records element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_get.htm&type=5&language=en_US) with these values.
    1. Set the custom object that you configured for additional benefits as the data source and set the filter to get all records. Apply filter conditions by using the input variables, if necessary.
    2. Store the results in a record collection variable.
4. [Add a Transform element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&type=5&language=en_US) with these values.
    1. Set the record collection variable (from the Get Records element) as the source and the healthcloudext\_\_HomeVisitPatientBenefitDetails Apex class as the target.
    2. Map the ID (system-generated), Benefit Name, Unit Price, and Unit Count fields in the source to the benefitId, benefitName, unitPrice, and unitCount fields in the target, respectively.
        
        We recommend that you use the healthcloudext\_\_HomeVisitPatientBenefitDetails Apex class as the target. However, you can also create and use a different Apex class, but make sure that your Apex class includes the benefitId (string), benefitName (string), unitPrice (decimal), and unitCount (decimal) field to map and transform the data correctly.
5. Create an Apex-Defined collection output variable named homeVisitPatientBenefitDetails for the healthcloudext\_\_HomeVisitPatientBenefitDetails Apex class.
6. [Add an Assignment element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_assignment.htm&type=5&language=en_US), and assign the output from the Transform element to the homeVisitPatientBenefitDetails variable.
7. Save your changes and activate your flow.

The flow is now ready to get additional benefits for the patient.

To help care coordinators get the additional benefits during the budget calculation, integrate the flow with the Home Visit Budget Lightning component.

#### See Also

- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up the Home Health Budget Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_component.htm&type=5&language=en_US)