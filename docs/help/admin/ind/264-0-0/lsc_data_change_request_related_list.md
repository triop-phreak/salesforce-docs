---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11f7d4e58f59ae378c2805b58684247f498a30e69162362566e877fa3b5ff8fb
title: Configure Related Lists for Data Change Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed24e189ac92f12a5dc2425af1f9353ca0facf40ec63e7c3aee0c88590886071
description: To enable users to access all the data change requests that they created for a specific record, add the Life Science - Related List component to the Life Science Data Change Request record page.
products:
  - Life Sciences
release: "264"
---
# Configure Related Lists for Data Change Requests

To enable users to access all the data change requests that they created for a specific record, add the Life Science - Related List component to the Life Science Data Change Request record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145092e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145092e68 ">To set up and configure Data Change Request features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145092e68 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Life Sciences Key Account Management permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Lightning App Builder**.
2. Edit a record page.
3. Search the list of components for Related List, and then drag the **Related List — Life Sciences** component onto the record page’s Related tab.
4. In the properties pane, customize the list.
    1. Enter the API name of Object: LifeSciDataChangeRequest.
    2. Enter the API name of the field set that you created on the child object.
        
        The field set defines the fields that you want to use as the list’s columns. For example, ADMIN\_DEFAULT\_LIST\_VIEW.
    3. Enter the title of the related list.
        
        For example, Data Change Requests.
    4. Enter the name of the Salesforce Lightning Design System (SLDS) icon that you want to include in the list header.
        
        Use the format group:name. For example, standard:lead\_list.
    5. To show data change requests matching the recordId in the component, enter this WHERE clause in SOQL format: DataChangeRecordIdentifier='{recordId}'.
    6. To show the number of records in the list header, select Show record count.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
        
        Important Make sure you remove the values specified for fields such as Action Handler API Name and New Action Handler API Name.
5. Save your changes.