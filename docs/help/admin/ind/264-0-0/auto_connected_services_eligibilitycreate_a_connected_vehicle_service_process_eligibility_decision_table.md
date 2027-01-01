---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34798e07da564e23b897159f32e47c451179ccecb8a22ef9df0e9cda916af2d7
title: Create a Connected Vehicle Service Process Eligibility Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitycreate_a_connected_vehicle_service_process_eligibility_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_connected_vehicle_service_process_eligibility_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7bd360f62e135f26323af6c870cd94e758c3b2c7ea90cf53a1b3d76d984854a
description: Use a decision table and a rule object to determine the qualification criteria for service process products. The decision table uses the attributes in a context definition as input and gives an output
products:
  - Automotive
release: "264"
---
# Create a Connected Vehicle Service Process Eligibility Decision Table

Use a decision table and a rule object to determine the qualification criteria for service process products. The decision table uses the attributes in a context definition as input and gives an output

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120870e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120870e63 ">To create a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120870e63 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

Create two custom fields Department\_c and Rating\_c of the data type Text in the Product Qualification object.

1. From the App Launcher, find and select **Product Catalog Management**.
2. From the Product Catalog Management app’s home page, click **Qualification Rules**.
3. To create a decision table, Click **New**.
4. For name, enter RemoteActionsSvcProcessEligibilityTable.
5. For Source Object, select **Product Qualification**.
    
    The Product Qualification object contains the rules for the decision table. Use one source object for one decision table.
6. For Filter Result By, select **Any Value**.
7. For Usage Type, select **Product Qualification**.
8. Click **Next**.
9. Select **Department\_c**, **Rating\_c**, and **ProductId** as input fields and an operator for each input field.
10. Select **IsQualified** as the output field.
    
    You can’t select a picklist (multi-select) type field as an output field.
11. Leave fields that aren’t selected as either Required Input or Output as Don't Use.
12. Click **Next**.
13. For Define Conditions Logic, select **All conditions are met (AND)**.
14. Save your changes.
15. Activate the decision table.