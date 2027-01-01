---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9191efa210400fbe5e55098f0e37884363e1912a89cee72634422667607e7ea
title: Create a Record Alert Expression Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_create_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_create_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5273378ee45baa4602b6e2d2714b6ad8d7661549228aeefd7796d7b644dd72a5
description: Using Business Rules Engine, build an expression set that triggers the Record Alert Template to show when a record meets the conditions in the expression set. You can also limit showing the alert only to users with a certain profile or role using the Get User Data element.
products:
  - Manufacturing
release: "264"
---
# Create a Record Alert Expression Set

Using Business Rules Engine, build an expression set that triggers the Record Alert Template to show when a record meets the conditions in the expression set. You can also limit showing the alert only to users with a certain profile or role using the Get User Data element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1126e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1126e65 ">To configure a record alert expression:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1126e65 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Access Record Alerts for Business Rules
                Engine</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Service Excellence</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create the Record Alert Expression Set record.
    1. From the App Launcher, select **Business Rules Engine**.
    2. In the navigation menu, select **Expression Sets**.
    3. Click **New**, and enter a name.
    4. For Usage Type, select **Record Alert**, and click **Save**.
    5. To open the Expression Set Builder, on the record page for your new expression set, click the expression set version.
2. Create two resources for the Get User Data element. One resource to control access by profile name, and a second resource to control access by role name. When you configure your conditions, you can use one or both resources.
    
    If you don’t need to control who can view the record alerts, skip this step.
    
    1. In the Expression Set Builder, click **Add Resource**.
    2. For Resource Type, select **Variable**.
    3. For Resource Name, enter Profile Name.
    4. For Data Type, select **Text**.
    5. Click **Done**, and then click **New**.
    6. For Resource Type, select **Variable**.
    7. For Resource Name, enter Role Name.
    8. For Data Type, select **Text**.
    9. Click **Done**.
3. On the Resource Manager tab, click **Variables**, and select the object alias you created in the Create an Object Field Alias topic. See [Use Source Field Aliases in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.use_field_aliases_in_expression_sets.htm&type=5&language=en_US).
4. Control access to the expression set based on a user’s role or profile.
    
    If you don’t need to control who can view the record alerts, skip this step.
    
    1. On the canvas, click +.
    2. In Search, enter and select **Get User Data** element.
    3. For User Profile ID, select **Profile Name**.
    4. For User Role ID, select **Role Name**.
5. Customize the role and profile access to the record by adding conditions.
    
    If you don’t need to control who can view the record alerts, skip this step.
    
    1. On the canvas, under Get User Data, click +.
    2. In Search, enter and select **Branch**.
    3. For Resource, select the Role Name or the Profile Name variable. For Value, enter the name of a role or a profile.
6. Click + to add the Record Alert Template to the expression set.
    1. In the Add Element Search, enter and select **Record Alert**.
    2. In the Resource Manager, click **Add New Resource** to add the input and output parameters.
        
        The input parameter is the developer name of the Record Alert Template. The output parameter is the custom element for the output after the conditions are met.
    3. For Resource 1, name the resource, for resource type select **Constant**, and for data type select **Text**. For the Default value enter the developer name of Record Alert Template.
    4. For Resource 2, name the resource, for the resource type select **Variable**, for the data type enter **Text**. For the resource name, enter templateOutput.
    5. On the Canvas, on the Record Alert element, in the Input Parameters, Record Alert Template Developer Name, enter the name of the input parameter.
    6. In Output Parameters, enter templateOutput.
7. In Element Details, select **Business Element**, and then select **Include in Output**.
8. Click **Save** and activate the expression set.

#### See Also

- [Link a Record Alert Data Source Expression Set Definition](https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_source_expression_set_definition.htm&release=264.0.0&type=5 "Link your expression set and the object in your expression set.")
- [Create an Object Field Alias](https://help.salesforce.com/s/articleView?id=ind.record_alerts_object_field_aliases.htm&release=264.0.0&type=5 "Create a field alias for the field that triggers the record alert in the expression set. To use object fields as variables in expression sets, the fields must have field aliases defined.")
- [Controlling Access Using Hierarchies](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&type=5&language=en_US)
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)