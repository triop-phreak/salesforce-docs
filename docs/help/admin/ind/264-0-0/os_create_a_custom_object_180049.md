---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b11151a0c245fca42d720ef18c16deea4390a6d18151cf7e50fb8cd7f977d1b7
title: Create a Custom Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_a_custom_object_180049.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_a_custom_object_180049.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24fd1d2db2a24b6c017d6538d45df4cb0620bc280bc81adc5b047b784fe604a6
description: This task only applies if you need to create a new custom object for a State Model.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Custom Object

This task only applies if you need to create a new custom object for a State Model.

To create the example Report\_Card\_\_c object:

1. In Lightning Experience, click the gear icon. Select **Setup** from the menu.
2. Click **Object Manager**.
3. Click **Create** and select **Custom Object**.
4. Specify the following settings. Leave other settings at their defaults.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d328302e56">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d328302e61">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e56 ">
                  <p style="margin-bottom:0;">Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e61 ">
                  <p style="margin-bottom:0;">Report Card</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e56 ">
                  <p style="margin-bottom:0;">Plural Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e61 ">
                  <p style="margin-bottom:0;">Report Cards</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e56 ">
                  <p style="margin-bottom:0;">Allow Search</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e61 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e56 ">
                  <p style="margin-bottom:0;">Launch New Custom Tab Wizard after saving this custom object</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d328302e61 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
            </tbody>
          </table>
5. Click **Save**.
6. On the New Custom Object Tab page, click the Tab Style field.
7. On the Tab Style Selector, select **Books**.
8. Click **Next** twice, then click **Save**.

[Configure the State Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_state_field_180119.htm&release=264.0.0&type=5 "One of the fields in the base object must have values that match all the State Model's state names. (Additional values are allowed.) Using a text field is required, and using a picklist is recommended. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, a Status field already exists for this purpose, and you can add values to it if necessary. If the Status field isn't suitable for your State Model or you are using a different object, you can choose a different field or create a new one.")