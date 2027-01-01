---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c3834b3c522cb5bf26cc2a512091dcaa6077342b5ffb07b8ab2f9f1fcb6658c
title: Activity Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_activities_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activities_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fce6f5c5d6989f8a8ae31be5205b105d3da8c646f1dfb93c9dcbd5cdfcbd7cf2
description: Learn what each Journey Builder activity does.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Activity Types

Learn what each Journey Builder activity does.

## Messages

 
| Activity Name | Description |
| --- | --- |
| Email | Sends any email created in Email Studio or Journey Builder to contacts that reach this activity. |
| SMS | Sends SMS messages configured in MobileConnect to contacts that reach this activity. |
| Push Notification | Sends push notifications to contacts that reach this activity. |
| Inbox | Sends a message to the app inbox of contacts that reach this activity. |
| In-App Message | Sends a full-page, window, or banner message to contacts that reach this activity. |
| LINE Carousel Message | Sends a LINE carousel or multi-content message to contacts that reach this activity. |

## Advertising

 
| Activity Name | Description |
| --- | --- |
| Advertising Audiences | Creates an Advertising Audience from available social networks. |
| Advertising Campaign | Creates an Advertising Audience and a simple Facebook advertising campaign. |

## Flow Control

 
| Activity Name | Description |
| --- | --- |
| Decision Split | Divides contacts based on a change in data associated with a contact. When you add a Decision Split activity, the journey evaluates contact data to decide the path to send each contact on. |
| Random Split | Divides the group of contacts in the journey into random groups in a configurable number of branches. |
| Engagement Split | Divides contacts based on a customer behavior. You configure the customer action that Journey Builder evaluates to determine which path to send contacts down. |
| Join | Directs contacts from one branch into another branch. Marketers split contacts into two or more branches and then reunite the contacts on the same branch so that they flow toward the same endpoint. |
| Wait By Duration | Keeps contacts from reaching the next activity for the time period set by a marketer. |
| Wait By Attribute | Keeps contacts from reaching the next activity until the day and time stored in a date-based attribute for that contact. |
| Wait Until Date | Keeps contacts from reaching the next activity until the specified end day and time. |
| Custom Split | Enables a marketer to customize a split activity to meet company-specific needs. |

## Customer Updates

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13991e280">Activity Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13991e283">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Activity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13991e280 ">Update Contact </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13991e283 ">
              <p>Automatically updates a contact’s data in a data extension. Marketers select a data
                extension where the activity updates data and choose the Attribute or Value that the
                activity is to update. Updating an Attribute or Value overwrites a value in an existing row.
                The existing value doesn’t increase incrementally and new rows aren’t added.</p>
              <p style="margin-bottom:0;">If no rows
                for the associated ContactKey exist, the system adds a row. If there are one or more
                existing rows for the associated Contact Key, the system updates existing rows and doesn’t
                add new rows.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Sales and Service Cloud

 
| Activity Name | Description |
| --- | --- |
| Object Activity | Creates or updates a Sales and Service Cloud record in an object when a contact in the journey reaches it. Use this activity when a journey creates or updates a custom object. |
| Contact | Creates or updates a contact in the Sales and Service Cloud for each Marketing Cloud Engagement contact that reaches this activity. |
| Opportunity | Creates an opportunity record in the Sales and Service Cloud. You can use Marketing Cloud Engagement contact attributes to populate fields on the opportunity record. |
| Convert Lead | Converts qualified leads from Sales and Service Cloud |
| Task | Creates or updates a task in Sales and Service Cloud for each Marketing Cloud Engagement contact that reaches this activity. |
| Update Campaign Member | Updates a Campaign record in the Sales and Service Cloud. |
| Add Member to Campaign | Looks up Campaigns in Sales and Service Cloud, and adds Marketing Cloud Engagement contacts to them |
| Account | Creates or updates an account in Sales and Service Cloud for each contact that reaches this activity |
| Choose Object | Creates or updates any type of object record in Sales and Service Cloud. Select the object to update, and then select the fields to update with Marketing Cloud Engagement attribute data. |
| Lead | Creates or updates a lead record in the Sales and Service Cloud for each contact that reaches the activity. |
| Case | Creates a case and associates it to a Sales and Service Cloud contact that matches the Marketing Cloud Engagement contact’s ID. |

## Custom

 
| Activity Name | Description |
| --- | --- |
| {Custom} | An activity fully configured by the marketer |

#### See Also

- [MobileConnect and Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_mobileconnect_with_journey_builder.htm&language=en_US)
- [MobilePush and Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_configuring_mobilepush_for_use_with_journey_builder.htm&language=en_US)
- [Create Custom Activities](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating-activities.html)