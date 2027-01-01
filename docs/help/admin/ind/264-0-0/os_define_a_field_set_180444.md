---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68a83965ea7f973e998ea01c868b033d0be889c4563da5679cbe81e325f3f965
title: Define a Field Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_define_a_field_set_180444.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57482a40686a9e8ef8ca542994a88c81c0ca6a069cf0290cbb69d833969251b1
description: This task is optional but recommended. If you don't define a field set, the State Model fetches all the fields in the base object. If the object has many fields, this can impact performance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define a Field Set

This task is optional but recommended. If you don't define a field set, the State Model fetches all the fields in the base object. If the object has many fields, this can impact performance.

If you define a field set, you must include all the fields that the State Model and State Rules need. This always includes the state and type fields and usually includes the lookup fields. It includes all the fields that the State Rules will use. The field set must be named FieldsAvailableInRules.

Creating a FieldsAvailableInRules field set for a related object is also recommended. This always includes the field that links it to the base object and all the fields that the State Rules will use.

To create the FieldsAvailableInRules field set for the Report\_Card\_\_c object:

1. In Setup, in the Object Manager, in the Report\_Card\_\_c object, click **Field Sets**, then click **New**.
2. Specify the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278389e50">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278389e55">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d278389e50 ">
                  <p style="margin-bottom:0;">Field Set Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d278389e55 ">
                  <p style="margin-bottom:0;">FieldsAvailableInRules</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d278389e50 ">
                  <p style="margin-bottom:0;">Field Set Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d278389e55 ">
                  <p style="margin-bottom:0;">FieldsAvailableInRules</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d278389e50 ">
                  <p style="margin-bottom:0;">Where is this used?</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d278389e55 ">
                  <p style="margin-bottom:0;">Report Card State Model</p>
                </td>
              </tr>
            </tbody>
          </table>
3. Click **Save**. The field palette appears.
4. Drag the following fields into the **In the Field Set** box: Grade, Graded Contact, State, and Type.
5. Click **Save**.

The needs of your state model determine your next task:

- If different State Models use different records of the same base object, [Configure the Type Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_type_field_180211.htm&release=264.0.0&type=5 "Use a type field if different State Models use different records of the same base object. (The Type Field Name and Type Field Value of the State Model will reference this field, if it applies.) For example, State Models for medical and car insurance might use the same InsuranceClaim__c object. In the Report_Card__c example, both students and teachers can be graded, but the State Model applies only to students.").
- If necessary, configure new fields that determine states. For the example, [Configure the Grade Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_field_180292.htm&release=264.0.0&type=5 "This field is specific to the Report_Card__c example. (A real-life example might have a Course field as well, but that isn't needed to show how the State Model works.) The default value is I for Incomplete.").
- If field values in related objects determine states, [Configure a Lookup Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_lookup_field_180375.htm&release=264.0.0&type=5 "Most State Model base objects are related to other objects such as Accounts or Contacts. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, lookup fields for these related objects, such as AccountId__c or ContactId__c, already exist. If the lookup field you need doesn't exist in your base object, you can create it.").

Then either [Add State Model Components to an Existing Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_an_existing_record_page_180517.htm&release=264.0.0&type=5 "Vlocity provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to an existing record page.") or [Add State Model Components to a New Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_a_new_record_page_180566.htm&release=264.0.0&type=5 "Salesforce provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to a new record page.").