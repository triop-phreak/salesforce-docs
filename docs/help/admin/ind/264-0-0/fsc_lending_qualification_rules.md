---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f71ac7703af40fe03e7aa2870f53d6c16ccbec7d33dc87c79c96ce2c741a5796
title: Qualification Rules in Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_qualification_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58fc00495d8e04b3a8c41f5c559fdd020953c58e3a0bea1fbe9bce0b81c3c31d
description: Use qualification rules within Product Catalog Management to display only eligible loan products or product categories to users. These rules can qualify or disqualify loan products and categories based on criteria such as applicant location, income, or member SLA (Gold/Platinum/Silver) for specific products. Use validation rules to make sure that loan products have a valid configuration and are compatible with other offerings. These rules validate product attributes. Exclusion rules prevent users from selecting conflicting loan products, while requirement rules guarantee that interdependent products are always chosen together.
products:
  - Financial Services
release: "264"
---
# Qualification Rules in Digital Origination for Lending

Use qualification rules within Product Catalog Management to display only eligible loan products or product categories to users. These rules can qualify or disqualify loan products and categories based on criteria such as applicant location, income, or member SLA (Gold/Platinum/Silver) for specific products. Use validation rules to make sure that loan products have a valid configuration and are compatible with other offerings. These rules validate product attributes. Exclusion rules prevent users from selecting conflicting loan products, while requirement rules guarantee that interdependent products are always chosen together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

To learn more about the key features of Qualification Rules and how they work together, check out [Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&language=en_US).

To show applicants qualification rules from your external system, review [Omnistudio Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&language=en_US) to learn how to configure the Omnistudio components to meet your business needs.

Context definitions provide efficient data access at every step of the process. A context definition defines the relationship between the nodes and the attributes within each node. Use nodes and attributes to easily access the relevant data from the mapped data source. Various Salesforce products offer predefined context definitions based on their business need.

Before continuing with the steps to create qualification rules for Digital Origination for Lending, review these resources to learn more:

- [Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&language=en_US)
- [Configuration Rules](https://help.salesforce.com/s/articleView?id=ind.set_up_configuration_rules.htm&language=en_US)
- [Transaction Management](https://help.salesforce.com/s/articleView?id=ind.qocal_quote_and_order_capture.htm&language=en_US)
- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&language=en_US)

Set up qualification rules for Digital Lending so that users see only loan products and product categories for which they’re eligible. Create a context definition with resources that are used in the qualification procedure expression set and used to run the qualification rules. Then, create a decision table to evaluate qualifications for the personal loan product when specified criteria are met. Finally, create qualification procedure expression sets that execute the qualification rules on products.

- **[Use Case Example Qualification Rules in Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_example.htm&release=264.0.0&type=5)**  
    To learn about creating and managing qualification rules for Digital Origination, consider the scenario of a customer applying for a personal loan, and then follow the steps to set it up.
- **[Assign Permissions for Digital Origination for Lending Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_permissions.htm&release=264.0.0&type=5)**  
    Assign Product Discovery Admin, Rule Engine Designer, and Product Catalog Management Designer permission sets to the users who set up qualification rules.
- **[Turn on Context Service for Digital Origination for Lending Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_context_definition_enable.htm&release=264.0.0&type=5)**  
    Simplify the sharing and consumption of business application data using Context Service.
- **[Set Up Context Definition for Digital Origination for Lending Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_context_definition_setup.htm&release=264.0.0&type=5)**  
    Simplify the sharing and consumption of business application data using Context Service. To run qualification rules, turn on context definition and configure it following the steps. This lets you use the qualification APIs and APEX Implementation.
- **[Create a Decision Table to Evaluate Product Qualifications for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_decision_table.htm&release=264.0.0&type=5)**  
    Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.
- **[Create a Qualification Procedure Expression Set for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_expression_set.htm&release=264.0.0&type=5)**  
    Create two Qualification Procedure Expression Sets that execute qualification rules on products through Context Definition. One runs Agent (User object) based qualification and another runs Customer Community User (Person Account object) based qualification rules.