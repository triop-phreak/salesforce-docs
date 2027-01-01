---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f7d5ed584b45f93363fdefde722ab4362ab8b62852bb781cf62b9e64e28e908
title: Specify Which Rule Engine to Use
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_advanced_configurator_specify_rule_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_specify_rule_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38839b44c2022b211654d74e7724a2577259d2335147ceb36d5f60769a4d78a9
description: Use the Transaction Type field in a quote to specify the rule engine to use for validating product configurations and executing configuration rules and constraints. Create Transaction Processing Type records based on your requirements, and then specify the default rule engine on the Revenue Settings page to validate product configurations and execute rules and constraints.
products:
  - Insurance
release: "264"
---
# Specify Which Rule Engine to Use

Use the Transaction Type field in a quote to specify the rule engine to use for validating product configurations and executing configuration rules and constraints. Create Transaction Processing Type records based on your requirements, and then specify the default rule engine on the Revenue Settings page to validate product configurations and execute rules and constraints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions of Revenue Cloud where Product Configurator is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d380831e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d380831e72 ">To create transaction processing type records and to select a default transaction
              processing type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d380831e72 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note While Business Rules Engine and Constraint Rules Engine can be enabled in the org at the same time, it's not recommended to change the Transaction Processing Type after quote creation. Switching between transaction types mapped to different rule engines may result in inconsistenties during rule execution.

- **[Update the Transaction Type to Use Standard Configurator](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_risk_engine.htm&release=264.0.0&type=5)**  
    If you enabled Advanced Configurator but need existing quotes to run with Standard Configurator instead, create a Standard Configurator transaction type and update quotes to use it. Existing quotes then run with Standard Configurator rules, while new quotes use the default TPT you specify.

## Create Transaction Type Records

Create Transaction Processing Type records based on the rule engine that you want to use.

- Before you create a Transaction Processing Type record, make sure that the [Configure Products at Runtime setting is turned on](https://help.salesforce.com/s/articleView?id=ind.product_configurator_enable_product_configurator.htm&type=5&language=en_US).
- Your org should have a Transaction Processing Type (TPT) that is not using Advanced Configurator. To use Advanced Configurator, create a new TPT and set its rule engine to AdvancedConfigurator.

- If only Constraint Rules Engine (the Set Up Configuration Rules and Constraints with Constraint Rules Engine setting) is enabled, Product Configurator uses Constraint Rules Engine to run configuration rules.
- If only Business Rules Engine (the Set Up Configuration Rules with Business Rules Engine setting) is enabled, Product Configurator uses Business Rules Engine only if StandardConfigurator is the rule engine specified in the associated Transaction Processing Type record. If the Transaction Type field on quotes and orders or the Rule Engine field on the Transaction Processing Type record is blank, Product Configurator doesn't run any configuration rules.
- If both rules engines are enabled, Product Configurator uses Business Rules Engine only if StandardConfigurator is the rules engine specified in the associated Transaction Processing Type record. Else, it uses Constraint Rules Engine.

1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
2. Turn on Transaction processing for quotes.
    
    To learn how the Transaction processing for quotes setting works in Transaction Management, see [Configure Transaction Management Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US).
3. Use TransactionProcessingType Tooling API to create a Transaction Processing Type record and specify the rule engine.
    
    Sales reps can’t see the fields in Transaction Processing Type records. If necessary, append the name of the rule engine to the Transaction Processing Type record name.
4. If necessary, [modify the field access settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US) of the Transaction Type field on the Quote objects to provide view access to the necessary profiles.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Create transaction type records with these details.

- URI: /services/data/v63.0/tooling/sobjects/TransactionProcessingType
- Request Type: POST
- Payload:
    
    `{ "SaveType": "Standard",  "Description": "<Enter a description>",  "DeveloperName": "<Enter a developer name>",  "MasterLabel": "<Enter a label>",  "RuleEngine": "<AdvancedConfigurator or StandardConfigurator>"}` 
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    - Enter the values for Description, DeveloperName, MasterLabel, and RuleEngine.
    - If you want to switch back to Standard Configurator after enabling Advanced Configurator in Revenue Settings, make sure the rule engine specified in the associated TPT record is set to StandardConfigurator.

## Select the Default Rule Engine

Select a default Transaction Processing Record, containing the rule engine type, to be assigned to quotes.

1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
2. In the ​​Transaction processing for quotes section, select the default transaction type.

When users create quotes, the Transaction Type field is automatically populated with the default Transaction Processing Type record. Admins and sales reps with the appropriate permissions can modify the Transaction Type field on quotes and orders.

When the Transaction Type field is blank and no default transaction type is defined:

- If the Set Up Advanced Configuration Rules and Constraints setting is turned on, the Advanced Configurator engine runs the configuration rules.
- If the setting isn’t turned on, configuration rules aren't run.