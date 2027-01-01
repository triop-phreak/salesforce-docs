---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2afa44ee07357e670c2c73db4a580ae9dcb5cf01057f2d8010d98b7832d29fcb
title: Delete a Search Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_delete_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_delete_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3eea82962901ee4538450f91c9d37e51949e86699029a25e69edb6974d7a8098
description: Delete unused configurations. You can’t delete LWR Experience site configurations that are currently used in a site.
products:
  - Cross Cloud
release: "264"
---
# Delete a Search Configuration

Delete unused configurations. You can’t delete LWR Experience site configurations that are currently used in a site. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5185e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5185e34 ">To use Search Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5185e34 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. From the action dropdown for the configuration to delete, select **Delete**.
3. Confirm the deletion.

If your configuration is applied in an Experience Cloud site, an error notifies you. Remove the configuration from the site and try again. 

#### See Also

- [Edit Searchable Objects in an Experience Cloud Site Configuration](https://help.salesforce.com/s/articleView?id=ai.search_manager_edit_lwr.htm&release=264.0.0&type=5 "Keep up with changing user needs by updating which objects are searchable in a configuration for LWR Experience sites.")