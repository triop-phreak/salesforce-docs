---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01d4702ecaa40b653ea0a767ffa92c3b6a8eb3c05e5604a54523b1f8f0c077b2
title: Convert Rules from Business Rules Engine into CML Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_convert_bre_rules_to_cml.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_convert_bre_rules_to_cml.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38414022cd5c4e6581e8c4d4fd2215a2fb6b47526ef3e57d498e8e7ef5b90457
description: Export rules from Business Rules Engine, then convert them to CML code and import them into Constraint Rules Engine.
products:
  - Revenue Cloud
release: "264"
---
# Convert Rules from Business Rules Engine into CML Code

Export rules from Business Rules Engine, then convert them to CML code and import them into Constraint Rules Engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33343e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33343e81 ">To import rules to Constraint Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33343e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

To migrate rules from Business Rules Engine (BRE) to CML, first add all relevant products with related classes, attributes, product components, product component groups, and bundle definitions to Product Catalog Management (PCM).

1. Go to https://www.npmjs.com/ and install the plugins @salesforce/plugin-data and @salesforce/plugin-bre-to-cml. For detailed instructions on importing rules to Constraint Rules Engine, see information in plugin-bre-to-cml.
2. To export rules from Business Rules Engine and save as a JSON file, in plugin-data, use the `sf data export bulk` command in the source org, as in this example. The `ConfigurationRuleDefinition` field contains the JSON representation of the BRE rule. To confirm that a rule exports successfully, in the WHERE clause add a search on Name = "myBreRuleToTest".
    
    ```
    sf sf data export bulk -o srcOrg --query "SELECT ApiName, ConfigurationRuleDefinition,Description, EffectiveFromDate, EffectiveToDate, Id, IsDeleted, Name, ProcessScope, RuleSubType, RuleType, Sequence, Status FROM ProductConfigurationRule WHERE RuleType = 'Configurator' AND Status = 'Active'" --output-file ./data/ProductConfigurationRules_Active.json --result-format json --wait 10 --all-rows
    ```
3. To convert the rules from the JSON file to CML code and save the code as a pair of CML and association files, in plugin-bre-to-cml, run the `sf cml convert prod-cfg-rules` command in the source org, as in this example. The value you pass as `—cml-api` is the API name for each generated CML constraint model. A 0-based index appends to that value with "\_" as a separator. To make sure that the rules convert successfully, inspect the CML rules before you import them to the target org.
    
    ```
    sf cml convert prod-cfg-rules --pcr-file data/ProductConfigurationRules_Active.json --cml-api CML_API --workspace-dir data --target-org srcOrg
    ```
4. To import the CML into the target org, run the import command for each CML rule that was generated during conversion. All classes, attributes, product components, product component groups, and bundle definitions must be present in the target org. You can select which CML rules to import, and import them in any order. If the conversion generates only one CML rule, import the rule for `CML_API_0`. See these examples.
    
    ```
    sf cml import as-expression-set --cml-api CML_API_0 --context-definition PricingTransactionCD2 --workspace-dir data --target-org tgtOrg   sf cml import as-expression-set --cml-api CML_API_N --context-definition PricingTransactionCD2 --workspace-dir data --target-org tgtOrg
    ```
5. Activate and test each imported CML rule.

The CML code for the imported rules uses a similar structure as that used to import bundle products from PCM into CML Editor. For detailed instructions on importing rules to Constraint Rules Engine, see information in plugin-bre-to-cml.

To edit the imported CML rules, such as creating new types or adding annotations, use the CML Editor in Product Configurator. To avoid unexpected outcomes, don’t make changes directly in the CML code. If you edit the CML rules in the target org and import the rules again, the later import overwrites the earlier import.

These behaviors are different in CML than in Business Rules Engine:

- In CML, conditional defaults for Set Default Attribute Value and Set Default Product aren’t supported.
- In CML, auto-adding multiple instances of a product isn’t supported. For example, consider this rule: if product == A and quantity > 5, auto-add B. In the Business Rules Engine, if there are 2 line items of product A with quantity greater than 5, two instances of product B are added. In CML, only 1 instance of product B is added.
- In CML, a message persists as long as a condition is true.