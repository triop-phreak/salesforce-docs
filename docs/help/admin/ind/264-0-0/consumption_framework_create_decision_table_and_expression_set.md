---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23a2fd5ed87ed9f014eb1405c6db4f595b183c84750b73dfbf6fb55f8825f74e
title: Decision Table and Expression Set Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_create_decision_table_and_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_create_decision_table_and_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46c700fe4561b5b3824b374b3c17dfb0d02fd1840ed1e478a338da67699450e0
description: Define the required fields and attributes to create decision tables and expression sets.
products:
  - Financial Services
release: "264"
---
# Decision Table and Expression Set Configuration

Define the required fields and attributes to create decision tables and expression sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions for Industries clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115320e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115320e64 ">To create, update, and delete expression sets and lookup table</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115320e64 ">Rule Engine Designer</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115320e64 ">To run the expression set and lookup table:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115320e64 ">Rule Engine Runtime</td>

        </tr>
      </tbody>
    </table>

Create a lookup table. Select **Financial Services Cloud**as the usage type and **Integration Provider Decision Requirement** as the source object. Create relevant fields that act as inputs to the lookup table by using Integration Provider Decision Requirement as the source. Make sure that these fields are defined in the context definition.

For example, include fields such as Name and Stage from the ApplicationForm root node and the Applicant child node. The output for the lookup table is fixed. Add these fields as output: RunAsUserId, RelatedObject, and IntegrationProviderDefId.

Design the expression set with Financial Services Cloud as the usage type. Select the context definition created. Use the prebuilt Integration Orchestration custom element in the expression set to create the business rules. Add a list group element and select a resource to add the Integration Orchestration element.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The integration orchestration component doesn’t support simulation of expression set.

Make sure that the attributes created in the context definition map to the input and output parameters. After you activate the expression set, the system generates integrations based on the lookup table's decision.

#### See Also

- [_Salesforce Help_: Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)