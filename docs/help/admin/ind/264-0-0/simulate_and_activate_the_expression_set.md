---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a4c8f4b1d3bde9ec3d4baee0b56b10f9ef6b91e4112fb2d8c5a9316bad7456
title: Simulate and Activate Your Expression Set Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/simulate_and_activate_the_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.simulate_and_activate_the_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3986426959dfe19c3040bcf0d8ec417bfa79f65e94f12db7641c6774b259f00
description: Before you activate your expression set, run simulations with default and custom test input variables. Different decision matrices or subexpression versions called in an expression set version can have different start date time and end date time values. Test different versions by changing the Effective Date value. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set version. If the expression set version is related to a context definition, you can simulate it by using the context mappings available in the context definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Simulate and Activate Your Expression Set Version

Before you activate your expression set, run simulations with default and custom test input variables. Different decision matrices or subexpression versions called in an expression set version can have different start date time and end date time values. Test different versions by changing the Effective Date value. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set version. If the expression set version is related to a context definition, you can simulate it by using the context mappings available in the context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14467e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14467e69 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14467e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14467e69 ">To use expression sets in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14467e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

Simulate the StudentDiscountCalculation expression set that we created to test if the expression set is working as intended, and then activate the set.

1. Open your expression set version in Expression Set Builder.
2. Click **Simulate**.
    
    The Input Mode dropdown displays the options for providing sample simulation data to the version.
3. To enter sample values for the expression set version variables in the Variables section, select **Simplified** Input Mode.
    
    ![Simplified input mode for simulation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/simplified_simulation_mode.png)
4. To enter sample values for the expression set variables in the JSON Input text box, select **Advanced** Input Mode.
    
    ![Advanced simulation mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/multiple_mappings.png)
    
    1. Change the selection to a mapping of your choice.
        
        The Context Mappings dropdown lists the available options if the expression set is linked to a context definition. The default context mapping is selected.
    2. Enter sample values for the variables in the JSON Input text box.
        
        Alternatively, download the sample JSON input file, modify the file with your input values, and paste the updated JSON inputs in the textbox.
5. Simulate the expression set.
    
    Here's how the simulation results look in Detailed View, which is the default simulation view.
    
    ![Step-wise simulation result.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/simulation_result.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
    
    Tip To see how the results appear to your users, switch to Concise View. Concise View shows the explanations for version steps where you added explainability message templates.
6. For comprehensive testing of the expression set, enter different variable values, change the mapping, and resimulate.
7. If you're happy with the simulation result, activate the expression set version.

#### See Also

- [_Salesforce Help_: Considerations for Calling Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_calling_expression_sets.htm&release=264.0.0&type=5 "Before you call expression sets from Flows, Omnistudio, or third-party workflows, review these considerations.")
- [_Salesforce Help_: Invoke an Expression Set in a Flow](https://help.salesforce.com/s/articleView?id=ind.invoke_an_expression_set_in_a_flow.htm&release=264.0.0&type=5 "After an expression set version is activated, invoke the version in a flow to run the rules configured in the expression set and return the outcomes to the flow.")
- [_Salesforce Help_: Call an Expression Set from an Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.invoke_expression_set_integration_procedure.htm&release=264.0.0&type=5 "To call an expression set from an Integration Procedure, and return the specified expression set’s results to the Integration Procedure, use the Expression Set Action.")
- [_Salesforce Help_: Call an Expression Set from an OmniScript](https://help.salesforce.com/s/articleView?id=ind.invoke_expression_set_omniscripts.htm&release=264.0.0&type=5 "To call an expression set that has at least one active version from an Omniscript, and to return the specified expression set’s results to the Omniscript, use the Expression Set Action.")