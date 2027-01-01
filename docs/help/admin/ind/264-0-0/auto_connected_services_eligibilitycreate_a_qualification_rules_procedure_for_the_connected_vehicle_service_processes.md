---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45061fc604907447f0e3783481df9f64611fcff61e7851886935d3dc94cf08ef
title: Create a Qualification Rules Procedure for the Connected Vehicle Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitycreate_a_qualification_rules_procedure_for_the_connected_vehicle_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_qualification_rules_procedure_for_the_connected_vehicle_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb897bcf64fe7e84f8232adb06a4834bfe8832e3a4dccdc72d53afd0cd595594
description: A qualification rules procedure uses an expression set and a context definition to evaluate the qualification of a service process product. In the expression set version, when you design the expression set, use the decision table created for determining service process product eligibility as the lookup table. Use the context definition’s tags for nodes and attributes as the list variables in the expression set’s steps.
products:
  - Automotive
release: "264"
---
# Create a Qualification Rules Procedure for the Connected Vehicle Service Processes

A qualification rules procedure uses an expression set and a context definition to evaluate the qualification of a service process product. In the expression set version, when you design the expression set, use the decision table created for determining service process product eligibility as the lookup table. Use the context definition’s tags for nodes and attributes as the list variables in the expression set’s steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79666e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79666e63 ">To create a qualification rule procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79666e63 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Qualification Rule Procedures**.
2. From the Qualification Procedures list view page, click **New**.
3. Specify these details.
    1. For Name, enter RemoteActionQualificationProcedure.
    2. For Usage Type, select **Product Qualification**.
    3. For Context Definition, select **VehicleOwnerAgentContext**.
    4. Save your changes.
4. From the Qualification Procedures list view, click the **RemoteActionQualificationProcedure** qualification rule procedure.
5. To open the qualification procedure in the expression set builder canvas, click the qualification procedure under Qualification Procedure Versions.
6. On the Expression Set Builder canvas, click the plus icon, and then select **Evaluate Qualification** for a qualification rule.
    
    You can also drag the element from the Elements panel.
7. For Lookup Table Details, select **RemoteActionsSvcProcessEligibilityTable**.
8. Select context definition tags as values for the ProductId, Department, and Rating input parameter values.
9. Select context definition tags as values for the IsQualified and Reason output parameter values.