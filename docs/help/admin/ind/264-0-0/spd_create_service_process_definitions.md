---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dea3817a831e24c0868342d0416036098acceb0ece1ea2ccb06260015bff2ac
title: Create and Activate Service Process Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_create_service_process_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_create_service_process_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb31c055e5d952e319b6d7c9e8d4f4a89aa51ab8770f68c8371c2fd623bb874b
description: Create a service process definition in the Service Process Studio and activate it so that service agents can launch it through the Action Launcher component on a record details page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Activate Service Process Definitions

Create a service process definition in the Service Process Studio and activate it so that service agents can launch it through the Action Launcher component on a record details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d742e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d742e60 ">To set up and use Service Process Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d742e60 ">
              <p>Industry Service Excellence permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.spd_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Service Process Studio and learn how to assign them.">Other required
                  object permissions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Service Process Studio Basics](https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&release=264.0.0&type=5 "Use Service Process Studio to create a service process definition from end to end. The Service Process Studio is a setup framework that helps you to create service process definitions seamlessly. The studio takes you through a set of steps starting from providing the basic details to associating a fulfillment flow.")

## Prerequisites

Before creating a service process definition, ensure that you:

1. Create your data attributes that store customer-provided information.
    
    See [Service Process Studio Data Attributes](https://help.salesforce.com/s/articleView?id=ind.spd_data_attributes.htm&release=264.0.0&type=5 "Data attributes store information that a customer provides and later make it available for use in service processes.").
2. Create and activate an OmniScript or screen flow that you plan to use as a request form for your service process.
    
    See [Service Process Studio Request Forms](https://help.salesforce.com/s/articleView?id=ind.spd_request_forms.htm&release=264.0.0&type=5 "A request form is an intake form that helps service agents to gather information from customers easily. Create a request form and associate it with a service process definition. Service agents can launch this request form from the Action Launcher component and get started with customer service operations quickly and efficiently.").
3. Create an Apex Class to implement the business logic required for the service process. Build this Apex class by implementing the ServiceProcessRequestPreProcessor Interface to ensure that they’re visible in Service Process Studio to associate with a service process definition.
    
    See [Service Process Studio Preprocessors](https://help.salesforce.com/s/articleView?id=ind.spd_preprocessor.htm&release=264.0.0&type=5 "A preprocessor represents business logic that must be run before creating a case for a service process request. For example, business logic for a checkbook request rejects a new request if there's an active request pending.").
4. Create an Integration Definition to integrate with external endpoints.
    
    See [Service Process Studio Integration Definitions](https://help.salesforce.com/s/articleView?id=ind.spd_integration_definitions.htm&release=264.0.0&type=5 "An integration definition is a framework to set up integrations with different external endpoints quickly and efficiently.").
5. Optionally, create a fulfillment flow to automate tasks required to complete the service process request.
    
    See [Service Process Studio Fulfillment Flows](https://help.salesforce.com/s/articleView?id=ind.spd_fulfillment_flows.htm&release=264.0.0&type=5 "A fulfillment flow represents the automation of the tasks required to complete a service process request after the case is created.").

## Create and Activate Your Definition

1. From Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Click **New Service Process**.
3. Create a definition.
    - To create a service process definition from the start, click **Create New**.
    - To create a service process definition from an out-of-the-box service process definition template, click **Create from Template**.
4. Based on your selection, do one of these actions:
    - Enter the service process name and API name, and click **Save & Launch**.
    - Select an out-of-the-box service process definition template, and click **Save & Launch**.
5. Click **Details** and enter the basic details such as name, API name, short description, and long description.
6. Click **Data Attributes**, and click **New Data Attribute** to create data attributes, and then save your changes.
7. Click **Request Form**, and click **Add** under Omniscript Form or Flow Form to select an Omniscript or screen flow as the request form.
    1. Select a request form relevant to your service process, and click **Add**.
    2. Save your changes.
8. Click **Preprocessor**, and click **Add Apex Class**.
    1. Select an Apex Class relevant to your service process, and click **Add**.
    2. Save your changes.
9. Click **Integration Definition**, and click **Add Integration Definition**.
    1. Select an Integration Definition relevant to your service process, and click **Add**.
    2. Save your changes.
10. Click **Fulfillment Flow**, and click **Add Fulfillment Flow**.
    1. Select a fulfillment flow relevant to your service process, and click **Add**.
    2. Save your changes.
11. To view all the details, click **View Summary**.
12. Save the service process definition and click **Activate**.