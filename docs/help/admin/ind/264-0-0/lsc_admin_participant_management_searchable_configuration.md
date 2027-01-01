---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4efe90a95bec2d086f9cac589429ac678efb89bb1c44cdb09e380ccb2050140
title: Create Searchable Object Configuration for Trial Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_searchable_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_searchable_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 578467d05aeb99df22dddb114a051235dffcb739752d778dc3bfbd1150b2cf8a
description: Use a searchable object to convert disparate pieces of data into a single searchable format. You can select a Data Processing Engine definition to transform the pieces of information across multiple objects and fields, and populate the searchable object with the consolidated data.
products:
  - Life Sciences
release: "264"
---
# Create Searchable Object Configuration for Trial Search

Use a searchable object to convert disparate pieces of data into a single searchable format. You can select a Data Processing Engine definition to transform the pieces of information across multiple objects and fields, and populate the searchable object with the consolidated data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148735e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148735e66 ">To configure the searchable object:</td>


            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148735e66 ">Use Criteria-Based Search and Filter system permission</td>


          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Criteria-Based Search and Filter, and select it.
2. On the Searchable Object Configuration tab, click **New**, and then enter the name of the searchable object.
    
    The API name is automatically populated.
3. Find and select **Research Study Searchable Field**.
4. (Optional) Enter a description for the searchable object.
5. Save your changes.
6. If you want to specify an alternative display format for fields used as filter criteria.
    1. Open the search configuration that you created.
    2. Under Filter Field Display Format, click **Edit** icon.
    3. In Select Filter Field Display Format, select **Picklist** for searchable object fields that you want to see as dropdowns.
    4. Save your changes.