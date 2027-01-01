---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67dd5274fbfa1dc64b250f714ce43330c95cc48242b0949d0fee93c16af103b3
title: Customize Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sapp_plus_builder_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b310a5c2c507138e07e58e613f222a2c3a3487a3b222215a646bf59267c64cc
description: To create workflows that are optimized for your users, choose cards, their actions, and their placement, and add other customizations.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Customize Configurations

To create workflows that are optimized for your users, choose cards, their actions, and their placement, and add other customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1089e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1089e56 ">To use Mobile Offline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1089e56 ">Mobile Offline for Salesforce Mobile App Plus</td>

          </tr>
        </tbody>
      </table>

- **[Add an Actions Card](https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder_customize.htm&release=264.0.0&type=5)**  
    Enable customers to build a place to host their Global Lightning Quick Actions.
- **[Add a Generic List Card](https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder_customize.htm&release=264.0.0&type=5)**  
    Let users configure lists of objects with up to two subfields.
- **[Add a Timed List Card](https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder_customize.htm&release=264.0.0&type=5)**  
    Display a list of objects where start and end times are pertinent data.
- **[Delete or Duplicate Components](https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder_customize.htm&release=264.0.0&type=5)**  
    Easily add or remove components to make customization even quicker.
- **[Reorder Components](https://help.salesforce.com/s/articleView?id=xcloud.sapp_plus_builder_customize.htm&release=264.0.0&type=5)**  
    Quickly change the order that components render on the landing page.

## Add an Actions Card

Enable customers to build a place to host their Global Lightning Quick Actions.

Add an Actions Card component to the canvas. Take one of these actions.

1. Select Actions Card from the Components menu on the left and drag it onto the canvas.
2. Click the + icon on the canvas and choose the Actions Card option.

![Builder screen with the Components menu and the plus button both highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderAddActionCard.png)

On the Properties Pane on the right, you can configure the following:

- Card title
- Actions to appear in the card
- Order of the actions

Click the **\+ Add action** button then select the type from the Available Actions dropdown menu.

![Builder screen with the add actions highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderAddActions.png)

## Add a Generic List Card

Let users configure lists of objects with up to two subfields.

Add a Generic List component to the canvas. Take one of these actions.

1. Select a Generic List Card from the Components menu on the left and drag it onto the canvas.
2. Click the + icon on the canvas and choose the Generic List Card option.

![Builder screen with the Components menu and the plus button both highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderAddGenericListCard.png)

On the Properties Pane on the right, you can configure the following:

- Card title
- Object for which to show records
- Order of the list
- Number of records to show on the home page (3-10)
- Field Properties
    - Main Field (required)
    - Subfields (optional, up to two)
- Icon Properties
    - Show (default) or Hide record icons
- Swipe Actions
    
    Objects can have swipe actions associated with them if they have subfields that support them. For example, a “Call” swipe action can be associated with the Account Phone field.
    
    - Supported actions
        - Call
        - Email
        - Maps
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)
            
            Note The subfield for Maps must be a text field that contains the fully mappable address.
    
    ![Swipe actions menu open with the dropdown list highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderSwipeActions.png)

## Add a Timed List Card

Display a list of objects where start and end times are pertinent data.

Add a Timed List component to the canvas. Take one of these actions.

1. Select Timed List Card from the Components menu on the left and drag it onto the canvas.
2. Click the + icon on the canvas and choose the Timed List Card option.

![Builder screen with the Components menu and the plus button both highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderAddTimedListCard.png)

A Timed List card is similar to a Generic List Card and has the same required fields along with two additional fields that can specify the start and end times for an activity.

For example, a Shift object has fields that represent the start and end time for each shift record.

![Object menu open to display the Start Time and End Time fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderStartEndTimes.png)

## Delete or Duplicate Components

Easily add or remove components to make customization even quicker.

To duplicate or delete a component, use the icons on the card header. Deleting requires confirmation.

![Canvas is shown with the copy icon and the trash icon both highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderDuplicateDelete.png)

## Reorder Components

Quickly change the order that components render on the landing page.

Use the four-sided arrow to drag the component above or below other components.

![Canvas is shown with the four-sided arrow highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/BuilderReorder.png)