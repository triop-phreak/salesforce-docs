---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 893ada1f6382ed9ca91d7f538b75ece9766809dc236d8bc814bfc37c17e30aa2
title: Provide Access to Account, Contact, and Employee Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_provide_access_to_account_and_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_provide_access_to_account_and_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 949267f28f2d92a69b2ecabc35aacee00677b2e49f71b335b82bf381a0ac40f7
description: Give service representatives the permission to create, update, and delete employee records.
products:
  - Service Cloud
release: "264"
---
# Provide Access to Account, Contact, and Employee Objects

Give service representatives the permission to create, update, and delete employee records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154666e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154666e55 ">Provide access to the Account, Contact, and Employee objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154666e55 ">HrServiceWorkspaceHrPsnl</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** next to the profile that’s assigned to service representatives.
3. In the Standard Object Permissions section, enable the Read, Create, Edit, and Delete access for the Accounts and Contacts objects.
4. In the Standard Object Permissions section, enable the Delete access for the Employees object.
    
    By default, the Read, Create, and Edit access is enabled for the Employees object. The developer name of the Employees object is Employee2.