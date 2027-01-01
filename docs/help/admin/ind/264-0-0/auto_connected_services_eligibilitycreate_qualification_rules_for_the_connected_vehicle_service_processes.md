---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b49d88fb0b47a764c7c3acc0dd6d8f13056c55b281c76445fbd893b3f324dba5
title: Create Qualification Rules for the Connected Vehicle Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitycreate_qualification_rules_for_the_connected_vehicle_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_qualification_rules_for_the_connected_vehicle_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14162b54e88b9adc7c78585dcc6c86844cc0ff9775cad3737462f822493a4af4
description: Control the visibility of service processes to your service agents by creating qualification rules. To create a qualification rule, define the input criteria that the service process product must meet to become visible. When a service process product meets the qualification criteria, service agents can launch the service process from the Action Launcher of a Vehicle record page.
products:
  - Automotive
release: "264"
---
# Create Qualification Rules for the Connected Vehicle Service Processes

Control the visibility of service processes to your service agents by creating qualification rules. To create a qualification rule, define the input criteria that the service process product must meet to become visible. When a service process product meets the qualification criteria, service agents can launch the service process from the Action Launcher of a Vehicle record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128402e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128402e63 ">To create a qualification rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128402e63 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. From the Product Catalog Management app’s home page, click **Qualification Rules**.
3. From the list of Qualification Decision Tables, click the **RemoteActionsSvcProcessEligibilityTable** decision table that you want to add a product qualification rule for.
4. From the Table tab on the decision table page, click **View Object Record Page**.
5. From the Product Qualifications list view page, select **New**.
6. For the first rule, enter the values for the input criteria to qualify eligibility of the Remote Notification service process.
    1. For ProductId, select the default operator as **Equals** and select **Remote Notification** as the value.
    2. For Department\_c, select the default operator as **Equals** and enter Customer Engagement as the value.
    3. For Rating\_c, select the default operator as **Equals** and enter Gold as the value.
7. For the second rule, enter the values for the input criteria to qualify eligibility of the Remote Door Lock and Unlock service process.
    1. For ProductId, select the default operator as **Equals** and select **Remote Door Lock and Unlock** as the value.
    2. For Department\_c, select the default operator as **Equals** and enter Emergency Assistance as the value.
    3. For Rating\_c, select the default operator as **Equals** and enter Gold as the value.
8. For the second rule, enter the values for the input criteria to qualify eligibility of the Remote Ignition Control service process.
    1. For ProductId, select the default operator as **Equals** and select **Remote Ignition Control** as the value.
    2. For Department\_c, select the default operator as **Equals** and enter Emergency Assistance as the value.
    3. For Rating\_c, select the default operator as **Equals** and enter Platinum as the value.
9. Save your changes.