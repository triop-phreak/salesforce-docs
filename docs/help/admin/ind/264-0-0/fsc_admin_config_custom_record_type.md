---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 447ccff61a96309107b26fdcf32a541e6e0a0b6d69139821ade808dfccb093c5
title: Create and Configure Custom Record Types for Individuals and Groups in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_custom_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_custom_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5952df4fe2e1fdf38ae4b2afb2eb8f785e930b1a75ca9bc655a52c979954245f
description: If your users have individuals or groups that don’t fit the default record type, you can create and configure a custom record type.
products:
  - Financial Services
release: "264"
---
# Create and Configure Custom Record Types for Individuals and Groups in Financial Services Cloud

If your users have individuals or groups that don’t fit the default record type, you can create and configure a custom record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82092e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82092e72 ">To create or edit custom metadata types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82092e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Create Record Types](https://help.salesforce.com/articleView?id=creating_record_types.htm&language=en_US)
- [_Salesforce Security Guide_: Assign Record Types and Page Layouts in the Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US)
- [What Is a Relationship?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_relationship.htm&type=5&language=en_US)
- [What Is a Group?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_group.htm&type=5&language=en_US)

## Create and Configure Custom Record Types for Individuals

First, create custom account record types. Next, configure the record type mapping for the custom account record types. Then assign the record types to the user profiles that need them.

1. Create a custom individual record type.
    1. From Setup, open **Object Manager**, and click **Account**.
    2. Open **Record Types**, and click **New**.
    3. For Existing Record Type, select **Individual**, give your new record type a label, add a description, and set it as active.
    4. Enable the record type for the proper profiles, assign to one or more layouts, and then save your changes.
2. Configure the record type mapping for a custom record type.
    
    1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
    2. Click **Individual Record Type Mapper** and then click **Manage Individual Record Type Mappers**.
    3. Click **New**.
    4. Enter Person Account as the label for the mapping record.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If your org already has a mapper called Person Account, you don't have to create another one. You can name additional mapping records as you like. The Person Account mapper is used by Financial Services Cloud to create records.
    5. Don’t change the automatically set **Individual Record Type Mapper Name**.
    6. For **Account Record Type**, enter the name of a valid person account record type to use in this mapping. You can use the default person account record type or one that you’ve created.
    7. (Optional) If you’re using a Developer Edition org, enter the org namespace for your org (not the package namespace) in the **Record Type Namespace (Account)** field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If you aren’t using a Developer Edition org, ensure that the **Record Type Namespace (Account)** field is blank.
    8. Leave the **Contact Record Type** field blank. Person accounts don’t use the contact record type.
    
    1. Leave the **Record Type Namespace (Contact)** field blank.
    2. Save your changes.

## Configure Custom Record Types for Groups

First, create custom account record types. Next, configure the record type mapping for the custom group record types. Then assign the record types to the user profiles that need them.

1. Create a custom record type.
    1. From Setup, open **Object Manager**, and click **Account**.
    2. Open **Record Types**, and click **New**.
    3. For Existing Record Type, select **Household**, give your new record type a label, add a description, and set it as active.
    4. Enable the record type for the proper profiles, assign to one or more layouts, and then save your changes.
2. Configure the record type mapping for a custom group record type.
    1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
    2. Click **Group Record Type Mapper**, and then click **Manage Group Record Type Mappers**.
    3. Click **New**.
    4. Enter the label of the record type that you created in step 1c.
    5. Don’t change the automatically set Group Record Type Mapper Name.
    6. For Account Record Type, enter your custom account record type name.
    7. Enter the account namespace for your custom record type’s org.
    8. Save your changes.
3. Verify that the new record type is assigned to the required profiles.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the profile to which you want to assign the new record type.
    3. Click **Object Settings**.
    4. Click **Accounts**.
    5. Click **Edit**.
    6. In the Account: Record Types and Page Layout Assignments section, verify that the record type is assigned to the profile.
    7. Set the new record type as the default if necessary.
    8. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important If you change or save an account and see the error “Your account record type is missing, a duplicate, or invalid. Ask your admin to check the group record type configurations in Setup.”, the record type doesn’t resolve through the Group Record Type Mapper.

A record type may be invalid in these situations:

- The mapper references a deactivated record type.
- An account record type shares a developer name with a person account record type.
- The Group Record Type Mapper doesn’t map the record type that you’re changing to.

From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**. Select **Group Record Type Mapper**, and verify that every referenced account record type is active and uniquely named. For the full list of conditions, see the Knowledge article ["Your account record type is missing, a duplicate, or invalid." error when an Account is created in Financial Services Cloud and Health Cloud](https://help.salesforce.com/s/articleView?id=000383364&type=1&language=en_US).