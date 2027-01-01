---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e5542b429a476b718eed74b1208c9db1e6c57d6be5a14f3230aa6eb4409d308
title: Update Multiple Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_massaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_massaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64bd555418bfe1c462925ab4fe458046e842a5d7db4376635e5e855cad993c1c
description: From any case list page, administrators can “mass update” multiple cases at once. From any queue list view, users can take ownership of one or more cases if they are a member of that queue, if they are higher in the role or territory hierarchy than a queue member, or if the organization’s default sharing for cases is Public Read/Write/Transfer.
products:
  - Service Cloud
release: "264"
---
# Update Multiple Cases

From any case list page, administrators can “mass update” multiple cases at once. From any queue list view, users can take ownership of one or more cases if they are a member of that queue, if they are higher in the role or territory hierarchy than a queue member, or if the organization’s default sharing for cases is Public Read/Write/Transfer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d102342e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102342e55 ">To change case owner:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102342e55 ">
              <p>Transfer Cases OR Transfer Record</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on cases</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102342e55 ">To close and change the status of cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102342e55 ">Manage Cases</td>

          </tr>
        </tbody>
      </table>

Check the boxes next to the desired cases and click the appropriate button. The following actions are possible:

- **Accept**—Assigns you as the owner of the selected cases in a queue list view. Any attached open activities are transferred to you as well. In organizations that do not have the Public Read/Write/Transfer sharing model for cases, you can take cases only from queues of which you are a member or if you are higher in the role hierarchy than a queue member.
- **Change Owner**—Assigns the cases to the one user or queue you specify. Any attached open activities are transferred to the new owner as well. When putting cases in a queue, the open activities are not transferred.
    
    In addition to the required user permissions for this feature, you must have read sharing access to the cases you are updating.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note When the selected Case records use multiple record types, the "Change Status" page shows the available Status values associated with the logged-in User's default Case record type. When using a single record type, the "Change Status" page shows values associated with that record type and its Support Process. When you change case ownership, any associated open activities assigned to the current case owner are transferred to the new owner.
- **Close**—[Closes the selected cases](https://help.salesforce.com/s/articleView?id=service.closing_cases.htm&release=264.0.0&type=5 "After you solve a customer’s case, you can close it from a few locations and create a solution or article to help solve similar cases.") using the values you specify. You can set a common Status and Reason and add any comments.
    
    You must have the “Manage Cases” permission and read/write sharing access to the cases to use this feature.
- **Change Status**—Changes the Status of the cases to the value you set.
    
    You must have the “Manage Cases” permission and read/write sharing access to the cases to use this feature.

#### See Also

- [Guidelines for Working with Cases](https://help.salesforce.com/s/articleView?id=service.cases_edit.htm&release=264.0.0&type=5 "A case is a customer question or feedback, and the customizations and features set up by your admin determine the fields and related lists you see on a case. Learn how you can get the most out of working with cases.")