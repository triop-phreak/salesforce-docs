---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 611e728c05defbf4f53e195f5968f62d8e8a9fe98c886b33e1cab051f8b8ee78
title: Manage Relationships Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_manage_relationships_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2244d8a8361e5c536ad2a1fd599c5fde11eefa1af0ad27158decbbaec27d476
description: This administrator-level document explains Relationships settings and how they affect Relationship behavior.
products:
  - Nonprofit
release: "264"
---
# Manage Relationships Settings

This administrator-level document explains Relationships settings and how they affect Relationship behavior.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Add New Relationship Types.](https://www.youtube.com/watch?v=es-z7s1xd08)

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Your Relationships Settings control how Relationships behave in the Nonprofit Success Pack.
- **[General Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    There are three General Settings for Relationships.
- **[Reciprocal Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    The Reciprocal Relationships list is what the List Setting uses to determine reciprocal relationships. You don't use Reciprocal Relationships settings if you are using the Value Inversion relationship method.
- **[Add a New Reciprocal Relationship to the List Setting](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Add a new relationship on the Relationship object and in NPSP Settings.
- **[List Setting Scenarios](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    The NPSP comes with predefined list settings for some common relationships. Here are some ideas for other common relationships you might want to add.
- **[Relationships Autocreation Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Auto-created Relationships allow a custom Contact lookup field on the Contact or Campaign Member objects to automatically trigger the creation of a new Relationship type of your choice. For example, you might have a "Referred by" lookup field on the Campaign Member object to represent when a person new to your organization was brought to an event by an existing constituent. Use the Relationships Autocreation setting to have a new relationship automatically established between these two contacts.
- **[Enable Tabular View for Relationships Viewer](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Relationships Viewer contains an optional tabular view that provides a version of Relationships Viewer for people using screen readers.

## Overview

Your Relationships Settings control how Relationships behave in the Nonprofit Success Pack.

There are three main areas to the settings:

- General Relationships Settings
- Reciprocal Relationships Settings
- Relationships Autocreation Settings

This document walks you through each of the major areas.

You can find Relationship Settings in the Nonprofit Success Pack.

Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).

![View relationship settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/manage_rels_settings_npspsettings.png)

## General Relationships Settings

There are three General Settings for Relationships.

- Reciprocal Method
- Gender Field
- Allow Auto-Created Duplicate Relations
- Enable Custom Field Sync
- Fields to Exclude from Sync

- **[Reciprocal Method](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    This setting is perhaps the most important of your Relationships settings, because it determines how the Nonprofit Success Pack generates your reciprocal relationships.
- **[Gender Field](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    This field specifies the gender of a Contact for the purposes of creating a reciprocal relationship. The value in the Gender field interacts with the values in the Reciprocal Method field (described above) to determine the correct reciprocal relationship.
- **[Allow Auto-Created Duplicate Relations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    By default, when an auto-created Relationship is triggered, and a Relationship between those Contacts of the same Type already exists, NPSP doesn't create a new, duplicate Relationship. Override this behavior and Salesforce will create a new Relationship each time the auto-create is triggered, regardless of any existing Relationships.
- **[Enable Custom Field Sync](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Select Enable Custom Field Sync to sync the Relationship fields between the two Contacts in a relationship pair.
- **[Fields to Exclude from Sync](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Select the Relationship fields you don't want synchronized between the two Contacts in a Relationship pair. This setting only applies when Enable Custom Field Sync is selected.

### Reciprocal Method

This setting is perhaps the most important of your Relationships settings, because it determines how the Nonprofit Success Pack generates your reciprocal relationships.

The options are:

- **List Setting** (the default) works in conjunction with gender and other predefined settings from your Reciprocal Relationships Settings “list” (see below) to set the appropriate Type on the reciprocal relationship. For example, if you create a relationship from a male's Contact record with Type “Son,” the NPSP automatically creates a reciprocal relationship of “Father” on the son's record. Most people leave the List Setting as the default and don't change it.
- **Value Inversion** works to reverse the relationship where it can. The key is to enter a Type with a delimiter around which the system will swap the words. So a Relationship with a type of "Mother-Daughter" would receive a reciprocal Type of "Daughter-Mother.” Value Inversion does not use any of the values in Relationship Reciprocal Settings. Instead, you only need to create picklist values on the Relationship object's Type field for both “Mother-Daughter” and “Daughter-Mother,” as in the above example.

With the List Setting method, Salesforce determines the appropriate gender-specific type based on one of two methods:

- **Pre-defined Gender field**: The Reciprocal Relationships setting looks for Female or Male values in a custom field on Contact records specifically for the purpose of tracking gender (see [Gender Field](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5 "This field specifies the gender of a Contact for the purposes of creating a reciprocal relationship. The value in the Gender field interacts with the values in the Reciprocal Method field (described above) to determine the correct reciprocal relationship.")). **This field is not standard in Salesforce and must be created by a system administrator.**
- **Salutations**: In the case where Salesforce cannot identify a gender on the contact, Salesforce evaluates the Salutation field to determine gender, if possible. (Ms. or Mrs. = Female and Mr. = Male.)

### Gender Field

This field specifies the gender of a Contact for the purposes of creating a reciprocal relationship. The value in the Gender field interacts with the values in the Reciprocal Method field (described above) to determine the correct reciprocal relationship.

For example, if you create a Relationship from a "Mother" Contact record to a female Contact record, the NPSP creates a reciprocal relationship of "Daughter," as opposed to "Son."

The Gender field can be any custom picklist or text field on the Contact record with the required values being Male and Female. You can add other values to the picklist as well without affecting the reciprocal relationship feature.

### Allow Auto-Created Duplicate Relations

By default, when an auto-created Relationship is triggered, and a Relationship between those Contacts of the same Type already exists, NPSP doesn't create a new, duplicate Relationship. Override this behavior and Salesforce will create a new Relationship each time the auto-create is triggered, regardless of any existing Relationships.

This setting is specific to the feature that auto-creates relationships based on a custom lookup field. (See [Manage Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5 "This administrator-level document explains Relationships settings and how they affect Relationship behavior.") for more information.)

### Enable Custom Field Sync

Select Enable Custom Field Sync to sync the Relationship fields between the two Contacts in a relationship pair.

This setting includes all fields on the Relationship object, except for fields that you identify in **Fields to Exclude from Sync**.

### Fields to Exclude from Sync

Select the Relationship fields you don't want synchronized between the two Contacts in a Relationship pair. This setting only applies when Enable Custom Field Sync is selected.

This setting only applies when **Enable Custom Field Sync** is selected.

## Reciprocal Relationships Settings

The Reciprocal Relationships list is what the List Setting uses to determine reciprocal relationships. You don't use Reciprocal Relationships settings if you are using the Value Inversion relationship method.

Here's how it works: If Salesforce can determine the contact's gender (based on the user-defined gender field or the salutation), then the reciprocal relationship is created using the value that matches the gender. If no Gender is specified, then Salesforce uses the Neutral value.

For example, in the following image, line 1 shows that if you create a Relationship from a male Contact record to a Contact whose type is Aunt, the automatic reciprocal relationship will show the male contact as her Nephew. Similarly, if you create the Relationship from a female Contact record to an “Aunt,” Salesforce creates the reciprocal relationship showing the female contact as a Niece. If no Gender is specified on the male or female contact's record, then Salesforce uses the Neutral value, in this case, “Sibling's Child.”

![Reciprocal settings applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/manage_rels_settings_relrecipsettngs.png)

You can add new reciprocal relationships by clicking **New Reciprocal Relationship**. (See [Manage Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5 "This administrator-level document explains Relationships settings and how they affect Relationship behavior.") for details.)

To delete relationships, click **Del**; doing this does not affect any existing Relationships.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you delete a Relationship from Reciprocal Relationship Settings, you'll also need to delete the picklist value from the Type field on the Relationship object. Otherwise, users will still be able to select the Relationship Type on a record.

## Add a New Reciprocal Relationship to the List Setting

Add a new relationship on the Relationship object and in NPSP Settings.

To add a new Relationship option, follow these steps:

- [Update the Relationship Type Picklist field](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5 "Before you can create a new Relationship Type, you must first add the value(s) to the Relationship object's picklist field.")
- [Create the Reciprocal Relationship in Reciprocal Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5 "Set up reciprocal relationships in NPSP Settings.")

- **[Update the Relationship Type Picklist field](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Before you can create a new Relationship Type, you must first add the value(s) to the Relationship object's picklist field.
- **[Create the Reciprocal Relationship in Reciprocal Relationships Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Set up reciprocal relationships in NPSP Settings.

### Update the Relationship Type Picklist field

Before you can create a new Relationship Type, you must first add the value(s) to the Relationship object's picklist field.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. From the list of objects, select **Relationship.**
4. Click **Fields & Relationships.**
5. In the list of fields, click **Type**. You may have to click **View All** to find the field.
6. Under Picklist Values, click **New**.
7. Type the new values into the text box, placing each on separate line.
    
    ![Select values available as relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/manage_rels_settings_addplvals.png)
8. Click **Save**.

### Create the Reciprocal Relationship in Reciprocal Relationships Settings

Set up reciprocal relationships in NPSP Settings.

1. Back at the Relationship Settings tab, under Reciprocal Relationship Settings, click **New Reciprocal Relationship**.
    
    ![Location of New Reciprocal Relationship option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/manage_rels_settings_newreciprel.png)
2. Fill out the text boxes and click Create Reciprocal Relationship.
    
    ![Create a Reciprocal Relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/manage_rels_settings_newrecipreled.png)

In this example we are saying that, whenever someone saves a relationship with a Type (Name) of “Brother”:

- If the reciprocal contact is male, create a reciprocal relationship of Brother.
- If the reciprocal contact is female, create a reciprocal relationship of Sister.
- If the reciprocal contact's gender is undefined, create a reciprocal relationship of Sibling.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note In this use case, we would normally define two more Reciprocal Relationship Types – one for Sister and one for Sibling – so that Salesforce would know what to do with all new types we've added.

## List Setting Scenarios

The NPSP comes with predefined list settings for some common relationships. Here are some ideas for other common relationships you might want to add.

**Siblings**

For tracking siblings we suggest that you add these List Setting entries:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e679">
                <strong>Name</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e685">
                <strong>Male</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e691">
                <strong>Female</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e697">
                <strong>Neutral</strong>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e679 ">
                Brother
              </td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e685 ">
                Brother
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e691 ">
                Sister
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e697 ">
                Sibling
              </td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e679 ">
                Sister
              </td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e685 ">
                Brother
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e691 ">
                Sister
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e697 ">
                Sibling
              </td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e679 ">
                Sibling
              </td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e685 ">
                Brother
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e691 ">
                Sister
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e697 ">
                Sibling
              </td>

            </tr>
          </tbody>
        </table>

**Deceased Spouses**

For tracking deceased spouses we suggest that you add these List Setting entries:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e782">
                <strong>Name</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e788">
                <strong>Male</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e794">
                <strong>Female</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e800">
                <strong>Neutral</strong>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e782 ">
                Widow
              </td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e788 ">
                Deceased Spouse
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e794 ">
                Deceased Spouse
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e800 ">
                Deceased Spouse
              </td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e782 ">
                Widower
              </td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e788 ">
                Deceased Spouse
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e794 ">
                Deceased Spouse
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e800 ">
                Deceased Spouse
              </td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e782 ">
                Deceased Spouse
              </td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e788 ">
                Widower
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e794 ">
                Widow
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e800 ">
                Surviving Spouse
              </td>

            </tr>
          </tbody>
        </table>

**Divorces and Former Spouses**

For tracking divorces and former spouses we suggest that you add these List Setting entries:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e884">
                <strong>Name</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e890">
                <strong>Male</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e896">
                <strong>Female</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72479e902">
                <strong>Neutral</strong>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e884 ">Ex-Husband</td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e890 ">
                Ex-Husband
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e896 ">
                Ex-Wife
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e902 ">
                Former Spouse
              </td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e884 ">Ex-Wife</td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e890 ">
                Ex-Husband
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e896 ">
                Ex-Wife
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e902 ">
                Former Spouse
              </td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e884 ">Former Spouse</td>

              <td data-label="Male" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e890 ">
                Ex-Husband
              </td>

              <td data-label="Female" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e896 ">
                Ex-Wife
              </td>

              <td data-label="Neutral" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d72479e902 ">
                Former Spouse
              </td>

            </tr>
          </tbody>
        </table>

## Relationships Autocreation Settings

Auto-created Relationships allow a custom Contact lookup field on the Contact or Campaign Member objects to automatically trigger the creation of a new Relationship type of your choice. For example, you might have a "Referred by" lookup field on the Campaign Member object to represent when a person new to your organization was brought to an event by an existing constituent. Use the Relationships Autocreation setting to have a new relationship automatically established between these two contacts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Relationship Autocreation](https://www.youtube.com/watch?v=4VsnhU9Av1E).

Before adding a new Auto-Created Relationship, an administrator must do the following:

1. Create a custom contact lookup field on either the Contact or Campaign Member.
2. Update the picklist values on the Relationship object's Type field (if they don't already exist – see the previous sections).
3. Add new Reciprocal Relationships in NPSP Settings (if they don't already exist – see the previous sections).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see the **NPSP Settings** tab in your org, you can find it in the App Launcher.

- **[Add a New Auto-Created Relationship](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_relationships_settings.htm&release=264.0.0&type=5)**  
    Add your custom relationship to Relationship Autocreation in NPSP Settings.

### Add a New Auto-Created Relationship

Add your custom relationship to Relationship Autocreation in NPSP Settings.

Navigate back to the NPSP Settings tab, select **Relationships** | **Relationships Autocreation**, and click New Automatic Relationship. Then:

1. Select the Object with which you want to make the association.
2. Select the Object Field. The example below shows a “Referred By” custom Contact lookup field, created on the Campaign Member Object.
3. Choose the Type of the Relationship. The reciprocal Type will automatically be created as well.
4. Select the Campaign Types on which this auto-create should fire.
5. Click **Create Automatic Relationship**.
6. (Optional) Create a new Automatic Relationship for each field that should trigger an auto-creation.
    
    ![Specify Automatic Relationship values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/manage_rels_settings_crautorel.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Special thanks to Brian Pickett, who also contributed to this documentation.

## Enable Tabular View for Relationships Viewer

Relationships Viewer contains an optional tabular view that provides a version of Relationships Viewer for people using screen readers.

1. Click ![Setup Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. Enter Profiles in Quick Find and select **Profiles**.
3. Find the profile you wish to edit and click its name.
4. Click **Apex Class Access**.
5. Click **Edit**.
6. Select and add the RelationshipsTreeGridController Apex class to Enabled Apex Classes.
7. Save the profile.
8. Repeat these steps for all other profiles you wish to enable tabular view for.

Optionally, add the tabular view to a Contact Lightning Record Page:

1. In Setup, click **Object Manager**.
2. Find and click **Contact**.
3. Click **Lightning Record Pages**.
4. Click the Lightning Page you wish to edit.
5. Click **Edit**.
6. Click and drag **Relationships Navigator** onto the page layout.
7. Save your update.