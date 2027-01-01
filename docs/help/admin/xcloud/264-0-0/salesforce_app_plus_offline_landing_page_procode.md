---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6bb63df96e79f0a8b175cc6fb7da775abe1f56f16c4ad0797c202530b2face
title: Customize with Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_landing_page_procode.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_landing_page_procode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 566c9535a32b64bcf0eaa7a5363e54b1672d87ed462e2f7f79fe1052c6b8714a
description: The landing page can be configured as a static resource file in JSON format. Edit the provided default JSON file and then upload it as a static resource to Salesforce.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Customize with Code

The landing page can be configured as a static resource file in JSON format. Edit the provided default JSON file and then upload it as a static resource to Salesforce.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Offline capabilities are no longer available with new Salesforce Mobile App Plus contracts as of July 31, 2026. If you currently use offline capabilities, you can continue using and renewing them with your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5059e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5059e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5059e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

A default landing page configuration is provided; use this default to build custom offline app experiences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note Only one landing page layout is allowed per organization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note If an object isn’t in the briefcase, it isn’t accessible without an internet connection.

## Prerequisites

- Set up the Offline App Starter Kit.
- Download the default JSON static resource for the landing page.

We recommend that you use Visual Studio Code to edit your landing page definition file. The VS Code is downloaded during setup of the Offline App Developer Starter Kit.

## Default Landing Page Configuration

The default Landing Page configuration includes some sample generic list cards for common objects such as Account, Contacts, and Opportunities. Use this configuration as a starting place to customize the landing page.

```json
{
  "view":{
    "definition":"generated/landing_page",
    "name":"component_view",
    "properties":{},
    "regions":{
      "components":{
        "name":"components",
        "components":[
          {
            "definition":"mcf/container",
            "name":"container",
            "properties":{
              "backgroundColor":"#F3F2f2"
            },
            "dataProviders":{},
            "regions":{
              "components":{
                "name":"components",
                "components":[
                  {
                    "definition":"mcf/card",
                    "name": "recently_viewed_contacts",
                    "properties":{
                      "label":"Recently Viewed Contacts",
                      "titleColor":"#EB7092"
                    },
                    "regions":{
                      "components":{
                        "name":"components",
                        "components":[
                          {
                            "definition":"mcf/list",
                            "name": "contact_list",
                            "properties":{
                              "label":"Recently Viewed Contacts",
                              "size": 5,
                              "objectApiName":"Contact",
                              "swipeActions": {
                                "call": [
                                  {
                                    "label": "Mobile",
                                    "value": "MobilePhone"
                                  }
                                ],
                                "email": [
                                  {
                                    "label": "Email",
                                    "value": "Email"
                                  }
                                ]
                              },
                              "fieldMap":{
                                "mainField":"Name",
                                "subField1":"MobilePhone"
                              },
                              "fields":{
                                "Name":"StringValue",
                                "MobilePhone":"StringValue",
                                "Email":"StringValue"
                              },
                              "orderBy":[
                                {
                                  "LastViewedDate":"DESC"
                                }
                              ]
                            },
                            "regions":{
                              "components":{
                                "name":"components",
                                "components":[
                                  {
                                    "definition":"mcf/recordRow",
                                    "name": "contact_row",
                                    "properties":{
                                    },
                                    "regions":{
                                    }
                                  }
                                ]
                              }
                            }
                          }
                        ]
                      }
                    }
                  },
                  {
                    "definition":"mcf/card",
                    "name": "account_card",
                    "properties":{
                      "label":"Accounts",
                      "titleColor":"#EB7092"
                    },
                    "regions":{
                      "components":{
                        "name":"components",
                        "components":[
                          {
                            "definition":"mcf/list",
                            "name": "account_list",
                            "properties":{
                              "label":"Accounts",
                              "size":5,
                              "objectApiName":"Account",
                              "fieldMap":{
                                "mainField":"Name",
                                "subField1":"Industry",
                                "subField2":"Id"
                              },
                              "fields":{
                                "Name":"StringValue",
                                "Industry":"StringValue",
                                "Id":"String"
                              },
                              "orderBy":[
                                 {
                                    "Name":"ASC"
                                 }
                              ]
                            },
                            "regions":{
                              "components":{
                                "name":"components",
                                "components":[
                                  {
                                    "definition":"mcf/recordRow",
                                    "name": "account_row",
                                    "properties":{
                                      "displayIcon":false
                                    },
                                    "regions":{
                                    }
                                  }
                                ]
                              }
                            }
                          }
                        ]
                      }
                    }
                  },
                  {
                    "definition":"mcf/card",
                    "name": "opportunity_card",
                    "properties":{
                      "label":"Upcoming Opportunities",
                      "titleColor":"#EB7092"
                    },
                    "regions":{
                      "components":{
                        "name":"components",
                        "components":[
                          {
                            "definition":"mcf/list",
                            "name": "opportunity_list",
                            "properties":{
                              "label":"Upcoming Opportunities",
                              "size":3,
                              "objectApiName":"Opportunity",
                              "fieldMap":{
                                "mainField":"Name"
                              },
                              "fields":{
                                "Name":"StringValue"
                              },
                              "orderBy":[
                                {
                                    "CloseDate":"ASC"
                                }
                              ]
                            },
                            "regions":{
                              "components":{
                                "name":"components",
                                "components":[
                                  {
                                    "definition":"mcf/recordRow",
                                    "name": "opportunity_row",
                                    "properties":{
                                      "displayIcon":false
                                    },
                                    "regions":{
                                    }
                                  }
                                ]
                              }
                            }
                          }
                        ]
                      }
                    }
                  }
                ]
              }
            }
          }
        ]
      }
    }
  },
  "target":"mcf__native",
  "apiName":"landing_page",
  "id":"8592e04f-f59b-4a19-9b1f-af7d55f2b491"
}
```

![Landing page default configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_default_config.png)

## Layout

Components are read and displayed top-down, according to the configuration file. Some components can have embedded child components.

Code example: A Landing Page containing two cards. Card1 = List of items. Card2 = a layout container holding 3 buttons.

```json
Container
    Card
        List
            Row
    Card
        Layout Container
            Button 
            Button
            Button
```

For the JSON definition, the embedded hierarchy is defined using the `regions` property — a component’s child components are defined in the `regions` area.

Code example: A container with a child component of a card, which has a list as its child component.

```json
{
    "definition": "mcf/container",
    "properties": {
        ...
    },
    "regions": {
        "components": {
        "components": [
            {
            "definition": "mcf/card",
            "properties": {
                ...
            },
            "regions": {
                "components": {
                "components": [
                    {
                    "definition": "mcf/list",
                    "properties": {
                        ...
                    },
                    "regions": {
                    ...
                    ...
                    ...
```

## Page Title

Optionally, a page title can be shown on the top of the Landing Page. Define a `title` property in the root element’s properties.

```json
{
  "view": {
    "definition": "generated/uem_output",
    "properties": {
      "title": "$my_home_page"
    },
    "regions": {
      "components": {
        "name": "components",
        "components": [
          {
            "definition": "mcf/container",
            "name": "mcf_container",
            "properties": {
              "description": "MCF native container",
              "label": "MCF Native",
              "backgroundColor": "#f3f2f2"
            },
            ...
          }
        ]
     }
   }
}
```

## Standard Components

Beyond `regions`, there are two key parts to a component:

- `definition`
- `properties`

The `definition` defines which component to display, such as `mcf/card`. It’s composed of a prefix that defines the framework where the component can be found and the component name. For example, `mcf/card` lives in the `mcf` framework, and is defined as `card`.

The `properties` defines customizable properties for the component, such as text strings, or configuration data.

## Scrollable Container

The scrollable container is a high-level container used as the overall container for all components. When the content contained within this component exceeds the screen height, it becomes scrollable.

The background color can be customized.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note This component fills the entire space of the Landing Page content. It’s recommended to use this component as the “root” component, as any other usage might result in undesired behavior.

Properties:

- backgroundColor: HexString
    - Background color for content
    - Default value is “#FFFFFF”

`{     "definition": "mcf/container",     "properties": {         "backgroundColor": "#F3F2f2"     },     "regions": {         "components": {             "components": [{                 ...embedded content components go here             }]     } }`

## Card

The card is a standardized container with an optional title. It’s used to display content in an encapsulated way, embedded in a round-edged rectangle with a white background.

![Landing page card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_card.png)

`{     "definition": "mcf/card",     "properties": {         "label": "Card Title"     },     "regions": {         "components": {             "components": [{                 ...embedded content components go here             }]     } }`

## Global Actions

The global actions card enables customers to build out a card to host their Global Lightning Quick Actions. On the card, a user can add up to six actions. When more than six actions are added, the sixth action converts to a More button, which is used to open an overflow page. The icons for actions come from the icons previously configured in Salesforce Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note Some actions don’t work offline unless they were previously invoked within a session.

![Landing page action card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_action_card.png)

![Landing page action card one action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_action_card_1.png)

Properties:

- Default Behavior: We show all available global actions for that user
- Configured Behavior: Configuration can be restricted
- Maximum of six actions on a single card
    - If more than six actions are configured, an overflow sheet is created.
    - If the overflow sheet wasn’t accessed before going offline, icons might not exist for those actions
- If actions aren’t used and behavior cached, this card might not work offline.
    - Limited offline functionality, even for cached actions
- Some actions require device permissions.
- Icons come from the server-side configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note LWC Global Actions must be set up on the server.

Code example: Default Behavior

`{                     "definition": "mcf/card",                     "name": "global_actions",                     "properties": {                       "label": "Global Actions"                     },                     "regions": {                       "components": {                         "name": "components",                         "components": [                           {                             "definition": "mcfp/actionList",                             "name": "actions_list",                             "properties": {},                             "regions": {}                           }                         ]                       }                     }                   }`

Code example: Configured Behavior

`{         "definition": "mcfp/actionList",                             "name": "actions_list",                             "properties": {},                             "regions": {                               "components": {                                 "name": "components",                                 "components": [                                   {                                     "definition": "mcfp/actionItem",                                     "name": "global_action",                                     "properties": {                                       "apiName": "Global.Scanner",                                     },                                     "regions": {}                                   }                                 ]                               }                             } }`

## Generic List

The generic list card allows users to configure lists of objects with up to two subfields for those objects. Customers choose to show or hide icons for generic list cards but can’t have a card with mixed row preferences.

Generic list cards have order-by support, allowing customers to choose how the data is ordered and presented to users. It’s recommended that these rows are used for custom or standard objects.

![Landing page generic list sub field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_generic_list.png)

![Landing page generic list two sub fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_generic_list_2.png)

Properties

- - Icon/No icon, Default icons
    - Title, and up to 2 subfields
    - OrderBy Support (ascending & descending)
        - Default: Last View Date
        - Field Name
        - Created Date
        - Owner Name
        - F-Name L-Name
        - Supports most other configurations
    - Filter Support
        - Simple: allows filtering when the value of the given field matches as configured
            
            `"where": {   "Name": "Test" }`
        - Conditional: allows filtering when the value matches for the given fields based on condition “and”, “or”
            
            `"where": {  "and": {   "Type": "Customer",   "Name": "Test"  } }`
    - Fields - Define all fields to query and their type
        - main field
            - subfield 1
            - subfield 2
    - Field Map - Indicates which field is displayed in each UX element
        - main field
            - subfield 1
            - subfield 2
- Suggested Row
    - Record Row; like Opportunity, Account, Contact
- Swipe Actions
    - Swipe actions can be configured with “left swipe” for objects with mobile specific actions of maps, call, and email. To implement, add the following actions to the UEM for the generic list card you want to add them to.
        
        - call - a list of {label, value}
        - email - a list of {label, value}
        - map - a list of {label, value}
            - value = street, city, state, postalCode, country
            - or, value - address (custom single text field representing the entire address)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)
        
        Note If a field value isn’t present for a swipe action to use, the swipe action option doesn’t show up.
    - Swipe actions can be configured with “right swipe” to show LWC Actions.

![Swipe actions on objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/swipe_actions.png)

Things of note:

- `Size: Number` defines the max number of rows to display. It’s optional with default value 5.
    - Maximum value recommendation: 10
    - Minimum value recommendation: 1
- `View.More` shows more records than the initial amount defined in the “Size” parameter. This loads up to 200 records per card.
- Multiple order-by fields use subsequent fields to break ties in prior fields. It can’t be used to sort before applying the size filter, and then sort again after the filter is applied. For example, you can’t sort by lastViewedDate and then alphabetize that list.
- Custom Objects must end in \_\_c

Code example: Generic List with call, email, and map swipe actions

`{   "definition": "mcf/list",   "name": "contact_list",   "properties": {     "label": "Contacts",     "size": 3,     "objectApiName": "Contact",     "orderBy":  [         {"LastViewedDate": "DESC"},         {"Name": "ASC"}     ],     "fields": {         "Name":"StringValue",         "Phone":"StringValue",         "ApiName":"String",         "MobilePhone": "StringValue",         "WorkPhone": "StringValue",         "WorkEmail": "StringValue",         "ShippingStreet": "StringValue",         "ShippingCity": "StringValue"     },     "fieldMap": {         "mainField": "Name",         "subField1": "ApiName",         "subField2": "Phone"     },     "swipeActions": {         "call": [         {             "label": "Mobile Phone",             "value": "MobilePhone"         },{             "label": "Work Phone",             "value": "WorkPhone"         }],         "email": [         {             "label": "Work Email",             "value": "WorkEmail"         }]         "map": [         {             "label": "Address",             "value": {                 "street": "ShippingStreet",                 "city": "ShippingCity"             }         }]    }   },   "regions": {     "components": {       "name": "components",       "components": [         {           "definition": "mcf/recordRow",           "name": "contact_row",           "properties": {},           "regions": {}         }       ]     }   } }`

Code example: Generic List without swipe actions

`{   "definition": "mcf/list",   "name": "contact_list",   "properties": {     "label": "Contacts",     "size": 3,     "objectApiName": "Contact",     "orderBy":  [         {"LastViewedDate": "DESC"},         {"Name": "ASC"}     ],     "fields": {         "Name":"StringValue",         "Phone":"StringValue",         "ApiName":"String"     },     "fieldMap": {         "mainField": "Name",         "subField1": "ApiName",         "subField2": "Phone"     }   },   "regions": {     "components": {       "name": "components",       "components": [         {           "definition": "mcf/recordRow",           "name": "contact_row",           "properties": {},           "regions": {}         }       ]     }   } }`

## Timed List

Display a list of objects where start and end times are pertinent data.

- You can customize this list by object type, along with a map of field names to the data, allowing for use with custom objects.
- The size of the list displayed can be customized.
- The list displays records with a start time on the current day.

The fields that can be mapped to are:

- `startTime`
- `endTime`
- `mainField`
- `subField1`
- `subField2`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note `mcf/timedRow` is recommended for the default TimedRow experience.

A list item with a start time before the current time, whose end time is after the current time, is considered a “Present” object and has a darker shade with an indicator. List items with end times earlier than the current time have a faded appearance.

Properties:

- _"size": Number_
    - Defines max number of rows to display
    - Optional, default is 5
- _"objectApiName": String,_
- _"fieldMap": {_
    - _"startTime": String,_
    - _"endTime": String,_
    - _"mainField": String,_
    - _"subField1": String,_
    - _"subField2": String_ _}_
- orderBy - set how rows are ordered. By default the field specified for startTime is used and sorted in ascending order.
- Filter Support
    - Simple: allows filtering when the value of the given field matches as configured
        
        `"where": {   "Name": "Test" }`
    - Conditional: allows filtering when the value matches for the given fields based on condition “and”, “or”
        
        `"where": {  "and": {   "Type": "Customer",   "Name": "Test"  } }`
- Swipe Actions
    
    - Swipe actions can be configured with “left swipe” for objects with mobile specific actions of maps, call, and email. To implement these actions, add the following to the UEM for the generic list card you want to add them to.
        
        - call - a list of {label, value}
        - email - a list of {label, value}
        - map - a list of {label, value}
            - value = street, city, state, postalCode, country
            - or, value - address (custom single text field representing the entire address)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)
        
        Note If a field value isn’t present for a swipe action to use, the swipe action option doesn’t appear.
    - Swipe actions can be configured with “right swipe” to show LWC Actions.
    
    ![Landing page timed list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_timed_list.png)

Code example: Timed list card with swipe actions

`{                     "definition": "mcf/card",                     "name": "timed_card",                     "properties": {                       "label": "Today's Visits",                       "titleColor": "#EB7092"                     },                     "regions": {                       "components": {                         "name": "components",                         "components": [                           {                             "definition": "mcf/timedList",                             "name": "scheduled_object_list",                             "properties": {                               "label": "Scheduled Object List",                               "size": 3,                               "objectApiName": "Store_Visit__c",                               "fieldMap": {                                 "startTime": "Start_Date_Time__c",                                 "endTime": "End_Date_Time__c",                                 "mainField": "Name",                                 "subField1": "Store_Display_Name__c",                                 "subField2": "Visit_Status__c"                               },                               "fields": {                                 "Name":"StringValue",                                 "Start_Date_Time__c":"DateTimeValue",                                 "End_Date_Time__c":"DateTimeValue",                                 "Store_Display_Name__c":"StringValue",                                 "Visit_Status__c":"PicklistValue",                                 "ShippingStreet": "StringValue",                                 "ShippingCity": "StringValue",                                 "ShippingState": "StringValue",                                 "ShippingPostalCode": "StringValue",                                 "ShippingCountry": "StringValue"                               },                               "orderBy": [                                 {"Start_Date_Time__c":  "ASC"}                               ],                               "swipeActions":{                                 "map": [                                     {                                         "label": "Shipping Address",                                         "value": {                                             "street": "ShippingStreet",                                             "city": "ShippingCity",                                             "state": "ShippingState",                                             "postalCode": "ShippingPostalCode",                                             "country": "ShippingCountry"                                          }                                     }                                 ]                               }                             },                             "regions": {                               "components": {                                 "name": "components",                                 "components": [                                   {                                     "definition": "mcf/timedRow",                                     "name": "simple_scheduled_object_row",                                     "properties": {},                                     "regions": {}                                   }                                 ]                               }                             }                           }                         ]                       }                     }                   }`

Code example: Timed list card without swipe actions

`{                     "definition": "mcf/card",                     "name": "timed_card",                     "properties": {                       "label": "Today's Visits",                       "titleColor": "#EB7092"                     },                     "regions": {                       "components": {                         "name": "components",                         "components": [                           {                             "definition": "mcf/timedList",                             "name": "scheduled_object_list",                             "properties": {                               "label": "Scheduled Object List",                               "size": 3,                               "objectApiName": "Store_Visit__c",                               "fieldMap": {                                 "startTime": "Start_Date_Time__c",                                 "endTime": "End_Date_Time__c",                                 "mainField": "Name",                                 "subField1": "Store_Display_Name__c",                                 "subField2": "Visit_Status__c"                               },                               "fields": {                                 "Name":"StringValue",                                 "Start_Date_Time__c":"DateTimeValue",                                 "End_Date_Time__c":"DateTimeValue",                                 "Store_Display_Name__c":"StringValue",                                 "Visit_Status__c":"PicklistValue"                               },                               "orderBy": [                                 {"Start_Date_Time__c":  "ASC"}                               ]                             },                             "regions": {                               "components": {                                 "name": "components",                                 "components": [                                   {                                     "definition": "mcf/timedRow",                                     "name": "simple_scheduled_object_row",                                     "properties": {},                                     "regions": {}                                   }                                 ]                               }                             }       Layout Container A layout container can be used to arrange components in a line, vertically or horizontally. Use the direction property as either row or column. The components to be aligned are arranged in the desired order as the layout’s children in the region’s area.  Landing page layout Properties: “direction”: “row” or “column” Code example: Aligning components together horizontally using row.  {     "definition": "mcf/layout",     "properties": {         "direction": "row"     },     "regions": {         "components": {             "components": [             {                 "definition": "mcf/text",                 "properties": {                     ...text properties                 }             },             {                 "definition": "mcf/button",                 "properties": {                        ...button properties                     },                 "regions": {}             }         ]         }     }   }                    }                         ]                       }                     }                   }`

## Text

A simple text field can be configured with different font weights and styles. Use the `text` property for the actual content to display.

Properties:

- _fontSize: Number_
    - _Optional, default size is 16_
- _fontWeight: “regular”, “semibold” or “bold”_
    - _Optional, default weight is regular_
- _color: Hex String_
    - _Optional, default color is #181818_
- _text: String_

`{     "definition": "mcf/text",     "properties": {         "text": "This is some text",         "fontWeight": "semibold"     } }`

## Button

You can assign a button a label and an action to be fired when selected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note

Currently, only `navigation` is supported for button actions. A page reference must be provided. The page reference can be to either an LWC or another Landing Page JSON configuration. These options are covered in the Navigation section.

![Landing page button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/landing_page_button.png)

Properties:

- label String
- pageRef: String

`{     "definition": "mcf/button",     "properties": {         "action": "navigate",         "label": "Let's navigate!",         "pageRef": "{"type":"standard__quickAction","state":{"objectApiName":"Account", "recordId":"001RN0000034xHvYAI"},"attributes":{"actionName":"Account.view"}}"         },     "regions": {} }`

Navigate to LWC Quick Actions by setting

- the pageRef `type` to `standard__quickAction`
- the actionName to the name of the LWC Quick Action

`"pageRef": "{"type":"standard__quickAction","state":{"objectApiName":"Account", "recordId":"001ABCXYZ"},"attributes":{"actionName":"Account.view"}}"`

## Navigation Values for Buttons and Actions

Navigate to Global LWC Quick Actions by prefixing the quick action API name with `Global`.

`"pageRef": "{"type":"standard__quickAction","state":{"objectApiName":"", "recordId":""},"attributes":{"actionName":"Global.barcodeScanner"}}"`

Navigate to another landing page configuration.

This pageRef example navigates to a static resource named `account_full_list.json`. Ensure the type is set to `native__mobileHomeBuilder`.

`"pageRef": "{"type":"native__mobileHomeBuilder","state":{},"attributes":{"source":"org","id":"account_full_list.json"}}"`

## Uploading Your Landing Page Definition

After you have finished constructing your JSON file, [Upload Your Landing Page Definition](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_upload_landing_page.htm&release=264.0.0&type=5 "After you have finished constructing your JSON file, upload it as a static resource to your org.").

## Limitations

_Record detail caching -_ The landing page caches previews of the first 200 records that apply to each card for offline use. The record details aren’t cached unless those records are also present in the Briefcase for that user. If an offline user tries to access record details for a record that isn’t in a briefcase, an error is shown.

For the optimal experience with a Landing Page, be sure to use [UI API compatible objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm).

## Offline Access

When launching the app while offline, the previously cached page is displayed. If no landing page override was downloaded, the default landing page contents are displayed.

- **[Upload Your Landing Page Definition](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_upload_landing_page.htm&release=264.0.0&type=5)**  
    After you have finished constructing your JSON file, upload it as a static resource to your org.