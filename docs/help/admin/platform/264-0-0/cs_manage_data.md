---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f9c0e5cbb5f63e2827e0a7821632cf8a0ca88654e939df9827d47f9896d113
title: Manage Custom Settings Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/cs_manage_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.cs_manage_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b72987e00c85d120374d9a92014987ba491876c4763d03ba696401a5eaa12a5
description: After creating custom setting and adding fields, you can add records, then use the values in these records in your Apex code and validation rules.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Custom Settings Data

After creating custom setting and adding fields, you can add records, then use the values in these records in your Apex code and validation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions.
              </p>
              <p style="margin-bottom:0;">Packages aren’t
                available in <strong>Database.com</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201453e87">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201453e87 ">Customize Application</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201453e87 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Custom Settings in the Quick Find box, then select **Custom Settings**.
2. Click **Manage** next to a custom setting, or from the detail page for a custom setting.
3. Provide or change values for the custom setting.
    
    If you’re managing a list setting:
    
    - To add data to the fields, click **New**.
    - To change the name of the data set or to change the data, click **Edit** next to the name of an existing set of data.
    - To delete the data set, click **Delete** next to the name of an existing set of data.
    
    If you’re managing a hierarchy setting, decide where in the permission hierarchy you want to add default data (organization, profile, or user).
    
    - To add default data at the organization level, click **New** in the Default Organization Level Value section. If data has already been defined for the organization, you can only edit or delete it.
    - To add default data at the profile or user level, click **New** in the lower section of the page, near the Setup Owner.

After you define data:

- To change the default data set at the organization level, click **Edit** in the Default Organization Level Value section.
- To delete the data set (only for hierarchical custom settings), click **Delete** in the Default Organization Level Value section.
- To view the data (only for hierarchical custom settings), click **View** next to the name of an existing set of data.

#### See Also

- [Custom Settings Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.cs_limits.htm&release=264.0.0&type=5 "When working with custom settings, be aware of the following considerations and limits on the amount of cached data.")