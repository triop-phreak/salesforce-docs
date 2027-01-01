---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41e7fe6b403d46b40c5e632abd099e3dc064e6b9fd689475496a1a1e7b366c23
title: Set Up an Account Contact Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_ap_set_up_account_contact_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_ap_set_up_account_contact_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ff39268bb33274242d97e4e27a87cfd043609e69a0e27a7ddcee2cbce286cd3
description: The account contact relationship associates an alumni record with the original employee record. The relationship helps you easily access the alumni record's parent record to see the employee details.
products:
  - Service Cloud
release: "264"
---
# Set Up an Account Contact Relationship

The account contact relationship associates an alumni record with the original employee record. The relationship helps you easily access the alumni record's parent record to see the employee details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158618e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">To enable Contact to Multiple Accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">To view page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">To edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">To change picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">To create page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158618e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Specify the default account behavior for your org.
    
    See [Enable Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&language=en_US).
2. Add a new picklist value to the Roles field, and name the value Alumni.
    
    See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US).
3. Add Related Contacts to the Related Lists section of the Person Account page layout.
    
    See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US).