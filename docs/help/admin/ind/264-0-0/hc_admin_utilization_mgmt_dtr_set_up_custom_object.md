---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274a72ab6b012ae6e6ef143bfed512fae6204197ef1157effe39f2d3e2c2f950
title: Set Up a Custom Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_set_up_custom_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_set_up_custom_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84ffab2a90e7bfaf35500c45242414b2deefaede9d2539267a60dad8710aa874
description: To represent plan types, code sets, and their associated questionnaires, create a custom object with fields that look up to Code Set and Omni Process, and a Plan Type text field.
products:
  - Health
release: "264"
---
# Set Up a Custom Object

To represent plan types, code sets, and their associated questionnaires, create a custom object with fields that look up to Code Set and Omni Process, and a Plan Type text field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55543e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e64 ">To create a custom object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Click **Create**, and then click **Custom Object**.
3. Enter Plan Type Code Set as the label and Plan Type Code Sets as the plural label of your custom object.
4. Save your changes.
5. From Object Manager, find and select **Plan Type Code Set**.
6. Click **Fields and Relationships**, then click **New**.
7. Create these fields.
    
      
    | Field Label | data type | related object |
    | --- | --- | --- |
    | Code Set | Lookup Relationship | Code Set |
    | Omni Process | Lookup Relationship | Omni Process |
    | Plan Type | Text | – |
8. Create an object tab for the custom object that you created.
    1. From Setup, in the Quick Find box, enter Tabs, and then select **Tabs**.
    2. In the Custom Object Tabs section, click **New**.
    3. Select your custom object from the Object dropdown, select a tab style, and click **Next**.
    4. Select the profiles that you want to make the tab available for, and click **Next**.
    5. Select the custom apps that you want to make the tab available for, and save your changes.

#### See Also

- [_Salesforce Help:_ Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US)