---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d60a402c4ec1c68ea48609584a22bb977675a8673d77a43a37dc1beb54e5fcb
title: Configure the Type Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_configure_the_type_field_180211.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_configure_the_type_field_180211.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bf0bbb89b78ec60248932242b1e29cb8132ad6e5a3e0883bc4f25ff026cf0a0
description: Use a type field if different State Models use different records of the same base object. (The Type Field Name and Type Field Value of the State Model will reference this field, if it applies.) For example, State Models for medical and car insurance might use the same InsuranceClaim__c object. In the Report_Card__c example, both students and teachers can be graded, but the State Model applies only to students.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Type Field

Use a type field if different State Models use different records of the same base object. (The **Type Field Name** and **Type Field Value** of the State Model will reference this field, if it applies.) For example, State Models for medical and car insurance might use the same InsuranceClaim\_\_c object. In the Report\_Card\_\_c example, both students and teachers can be graded, but the State Model applies only to students.

To create the Type\_\_c field for the Report\_Card\_\_c object:

1. In Setup, in the Object Manager, in the Report\_Card\_\_c object, in the Fields & Relationships tab, click **New**.
2. Click **Picklist**, then click **Next**.
3. Specify the following settings. Leave other settings at their defaults.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182576e56">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182576e61">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e56 ">
                  <p style="margin-bottom:0;">Field Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e61 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e56 ">
                  <p style="margin-bottom:0;">Enter values, with each value separated by a new line</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e61 ">
                  <p style="margin-bottom:0;">(selected)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e56 ">
                  <p style="margin-bottom:0;">(value list)</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e61 ">
                  <p>Student</p>
                  <p style="margin-bottom:0;">Teacher</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e56 ">
                  <p style="margin-bottom:0;">Use first value as default value</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e61 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e56 ">
                  <p style="margin-bottom:0;">Restrict picklist to the values defined in the value set</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e61 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e56 ">
                  <p style="margin-bottom:0;">Always require a value in this field in order to save a record</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182576e61 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
            </tbody>
          </table>
4. Click **Next** twice, then click **Save**.

The needs of your state model determine your next task:

- If necessary, configure new fields that determine states. For the example, [Configure the Grade Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_field_180292.htm&release=264.0.0&type=5 "This field is specific to the Report_Card__c example. (A real-life example might have a Course field as well, but that isn't needed to show how the State Model works.) The default value is I for Incomplete.").
- If field values in related objects determine states, [Configure a Lookup Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_lookup_field_180375.htm&release=264.0.0&type=5 "Most State Model base objects are related to other objects such as Accounts or Contacts. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, lookup fields for these related objects, such as AccountId__c or ContactId__c, already exist. If the lookup field you need doesn't exist in your base object, you can create it.").
- For better performance, [Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&release=264.0.0&type=5 "This task is optional but recommended. If you don't define a field set, the State Model fetches all the fields in the base object. If the object has many fields, this can impact performance.").

Then either [Add State Model Components to an Existing Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_an_existing_record_page_180517.htm&release=264.0.0&type=5 "Vlocity provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to an existing record page.") or [Add State Model Components to a New Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_a_new_record_page_180566.htm&release=264.0.0&type=5 "Salesforce provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to a new record page.").