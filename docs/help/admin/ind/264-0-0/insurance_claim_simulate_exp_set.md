---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acd17c1dc69cae5ef514c363bb5521e6d543c5265286e1d4932acfb888335023
title: Simulate and Activate Your Expression Set Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_simulate_exp_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_simulate_exp_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ac3f6cc50ec67a39b6c69b680ea8212602a7621a4b7148e1325a40765f80bef
description: After you modify the expressions and activate it for runtime usages, run simulations with default and custom test input variables. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set version. The expression set version is linked to a context definition. Perform the simulation by using the context mappings available in the context definition.
products:
  - Insurance
release: "264"
---
# Simulate and Activate Your Expression Set Version

After you modify the expressions and activate it for runtime usages, run simulations with default and custom test input variables. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set version. The expression set version is linked to a context definition. Perform the simulation by using the context mappings available in the context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178239e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d178239e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Simulate the custom expression set that you created to test if the expression set is working as intended, and then activate the set.

1. Open your expression set version in Expression Set Builder.
2. Click **Simulate**.
    
    The Input Mode dropdown displays the options for providing sample simulation data to the version.
3. To enter sample values for the expression set variables in the JSON Input text box, select **Advanced** Input Mode.
4. Enter sample values for the variables in the JSON Input text box.
    
    Alternatively, download the sample JSON input file, modify the file with your input values, and paste the updated JSON inputs in the textbox.
5. Simulate the expression set.
6. For comprehensive testing of the expression set, enter different variable values, change the mapping, and resimulate.
7. If you're happy with the simulation result, activate the expression set version.