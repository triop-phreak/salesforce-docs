---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 722792f65fb46969e4557211e64db75ef679b9864eb2da78a801fbbf48e8757c
title: Set Up Provider Activity Measure Types for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_provider_activity_measure_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d856375ba979bfe3ea88d1b8c7a6c08ca1bb2f8af6e0c9d06309dda9d50db32
description: Provider activity measure type helps you track activities at a more granular level, down to the specific activity that a field representative performs. Define measure types for various kinds of interactions, such as face-to-face visits, product-related meetings, emails, and any other customer touchpoint that you want to track. These measure types help organizations establish the activities that count towards a representative's goal and monitor their progress.
products:
  - Life Sciences
release: "264"
---
# Set Up Provider Activity Measure Types for Activity Plans

Provider activity measure type helps you track activities at a more granular level, down to the specific activity that a field representative performs. Define measure types for various kinds of interactions, such as face-to-face visits, product-related meetings, emails, and any other customer touchpoint that you want to track. These measure types help organizations establish the activities that count towards a representative's goal and monitor their progress.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231771e70">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231771e70 ">To set up provider activity measure types:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231771e70 ">Life Sciences Commercial Admin permission set</td>

            </tr>
          </tbody>
        </table>

Create measure types based on the Visit, Provider Visit, Provider Visit Product Detailing, or Life Science Email object, or any custom object you want.

Watch these videos to learn more.

- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Configure Activity Plan Administration Settings](https://salesforce.vidyard.com/watch/GAcQNdLeeyf7qK9z9rp2cM)
- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Configure an Activity Plan Type that Includes Products](https://salesforce.vidyard.com/watch/5GdPZQXFKVfaBPSNasCkvv)
- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Integrate Custom and Email Objects with Activity Plans](https://salesforce.vidyard.com/watch/CWxb1DC5sqzk3iWDzqiLvE)

Prerequisites

- The Activity Type Field and the Activity Type Field Value fields are optional, but if you want to capture these details for visits, add picklist values to the Channel field on the Visit object. Also, review the fields on the Provider Visit, Provider Visit Product Detailing, and Life Science Email objects, and add the required picklist values.
- For non-product activity types, create custom number fields on the Provider Account Territory Information object that capture the following information.
    - Scheduled activity count: Stores total count of scheduled activities.
    - Actual activity value: Stores total goal value from provider activity goals.
    - Actual activity count: Stores total count of completed activities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To track the total volume of activity performed, leave the Activity Type Field and the Activity Type Field Value fields blank. This helps the system to track records in aggregate, such as processing all the Visit records without filtering by activity type.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Plans**, and then select **Activity Plan Administration**.
3. To create a provider activity measure type, click **New**.
4. On the New Provider Activity Measure Type window, under General Information, complete the fields as needed.
    1. For Activity Object, select the object that represents the activity or interaction you want to track.
        
        Possible values include standard objects like Visit, Provider Visit, Provider Visit Detailing, or Life Science Email, or any custom object you set up.
    2. Enter a custom label and API name for the activity type.
        
        The label is shown in reports. The API name represents the unique identifier of the record.
        
        For example, for an activity type that represents a visit, enter Phone Visit as the label. The API name is automatically populated.
    3. For Activity Type Field, select a field on the activity object that you want to include for tracking.
        
        This field helps you filter your tracking to a category or sub-type of an activity.
        
        For example, if you select Visit as the activity object, select one of its fields in Activity Type Field, such as Channel.
    4. For Activity Type Field Value, enter the value of the field you selected as the activity type.
        
        This field helps you filter for the specific activity you want to track. Make sure that the value you enter exactly matches the field value in the org.
        
        For example, if you select Channel as the Activity Type Field, add the type of channel the activity is performed through, such as Phone. Make sure Phone is a valid picklist value in Visit's Channel field.
    5. If needed, for Activity Type Exclusion Field, select a field you want to exclude from the activity plan.
    6. For Activity Account Field, select a field on the activity object that references an account.
        
        For activities set up by using custom objects, select a field that has a lookup to the Account object, or select any text field that stores an external identifier of an account.
        
        For example, select the Visit object's Account ID as the activity account field.
    7. For Activity Territory Field, select a field on the activity object that references a territory.
        
        For activities set up by using a standard object, select a field that has a lookup to the Territory object. Custom objects don't support a lookup field to the Territory object. For activities set up by using a custom object, create a text field with a length of 18 characters to store the 18-character Salesforce record ID of the associated Territory2 record, and then select the External ID checkbox for that field. This configuration makes the field available for selection as the Activity Territory Field.
        
        For example, select the Visit object's Territory ID as the activity territory field.
    8. For Activity Type Date Time Field, select the date time field that stores information about when the activity occurred.
        
        For custom activities, select the corresponding date time type field on the custom object.
        
        For example, select the Visit object's Planned Start Date field.
    9. Assign a number for the display order.
        
        This field determines the order in which an activity plan is shown on the account page and the home page.
    10. Select **Active**.
        
        This configuration enables goal tracking for the provider activity.
5. Activity plans track both scheduled (future) and completed (past) activities. To facilitate activity tracking as it moves from one state to another, in the Activity Status Information section, define the statuses that correspond to each state.
    
    Verify the status values exist or are configured in your org.
    
    1. For Activity Type Status Field, select the field on the activity object that represents the status that you want to track.
        
        For example, select the Visit object's Status field.
    2. For Activity Type Scheduled Status List, enter a semicolon-separated list of status values that represent scheduled activities.
        
        For example, enter Planned.
        
        If you enter multiple values using semicolons, avoid spaces after the semicolons. For example, enter Planned;Draft;NotStarted.
    3. For Activity Type Status List, enter a semicolon-separated list of status values that represent completed activities.
        
        For example, enter Completed.
        
        If you enter multiple values using semicolons, avoid spaces after the semicolons. For example, enter Completed;Done;Over.
6. Add provider account territory info for non-product-based activities. In the Provider Account Territory Information Field section, add the following fields.
    1. For Aggregated Activity Scheduled Field, enter the custom number field on the Provider Account Territory Information that refers to the scheduled activity count.
    2. For Aggregated Goal Field, enter the custom number field on the Provider Account Territory Information that refers to the actual activity value.
    3. For Aggregated Activity Actual Field, enter the custom number field on the Provider Account Territory Information that refers to the actual activity count.
7. Save your changes.

- **[Provider Activity Measure Type: Product-Based Visit](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5)**  
    Monitor interactions between field representatives and healthcare professionals that involve the discussion of products. Define provider activity measure types to track product-based visits by using the Provider Visit Product Detailing object.
- **[Provider Activity Measure Type: Email](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5)**  
    Monitor different kinds of employee activities, including interactions that happen over email. Configure provider activity measure types to track activities defined by the Life Science Email object.
- **[Provider Activity Measure Type: Custom Object](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_measure_type.htm&release=264.0.0&type=5)**  
    Track any activity of your choice by defining provider activity measure types for custom objects.

## Provider Activity Measure Type: Product-Based Visit

Monitor interactions between field representatives and healthcare professionals that involve the discussion of products. Define provider activity measure types to track product-based visits by using the Provider Visit Product Detailing object.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Plans**, and then select **Activity Plan Administration**.
3. To create a provider activity measure type, click **New**.
4. On the New Provider Activity Measure Type window, under General Information, complete the fields as needed.
    1. For Activity Object, select **Provider Visit Product Detailing**.
    2. Enter a custom label and API name for the activity type.
        
        For example, enter Phone Visit - Products as the label. The API name is automatically populated.
    3. For Activity Type Field, select **Provider Visit Channel**
        
        Refers to the field that references the activity type via the parent Provider Visit object.
    4. For Activity Account Field, select **Account**.
    5. For Activity Territory Field, select **Territory**
    6. For Activity Type Date Time Field, select the field that stores information about when the activity occurred, such **Provider Visit Planned Start Time**.
    7. Assign a number for the display order.
    8. Select **Active**.
5. Activity plans track both scheduled (future) and completed (past) activities. In the Activity Status Information section, define the statuses that correspond to each state.
    1. For Activity Type Status Field, select the field on the activity object that represents the activity type's status, such as **Provider Visit Status**.
    2. For Activity Type Scheduled Status List, enter a semicolon-separated list of status values that represent scheduled activities.
    3. For Activity Type Status List, enter a semicolon-separated list of status values that represent completed activities.
6. Add advanced configurations for related objects because the activity object, Provider Visit Product Detailing, doesn’t directly reference an account field.
    1. For Activity Parent Object, select **Provider Visit**.
        
        Refers to the activity object's parent.
    2. For Activity Product Field, select **Product ID**.
        
        This configuration is required for tracking product-based visit activities.
    3. For Activity Parent Object Relationship Field, select **Provider Visit ID**.
        
        Refers to the lookup field on the child object that references the parent object.
7. Save your changes.

## Provider Activity Measure Type: Email

Monitor different kinds of employee activities, including interactions that happen over email. Configure provider activity measure types to track activities defined by the Life Science Email object.

The following steps help you track scheduled emails that have been successfully sent. Use them as an example to set up your own configurations.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Plans**, and then select **Activity Plan Administration**.
3. To create a provider activity measure type, click **New**.
4. On the New Provider Activity Measure Type window, under General Information, complete the following fields.
    
    1. For Activity Object, select **Life Science Email**.
    2. Enter a custom label and API name for the activity type.
        
        For example, enter Email as the label. The API name is automatically populated.
    3. For Activity Type Field, select a field on the Life Science Email object that you want to include for tracking.
        
        For example, select **Urgency Type**.
    4. For Activity Type Field Value, enter Scheduled
        
        Make sure that the value you enter exactly matches the field value in the org.
    5. If needed, for Activity Type Exclusion Field, select a field you want to exclude from the activity plan.
    
    For example, select **Bounced**.
    
    1. For Activity Account Field, select a field on the activity object that references an account, such as **To Account ID**
    2. For Activity Territory Field, select a field on the activity object that references a territory, such as **Territory ID**.
    3. For Activity Type Date Time Field, select **Sent Date Time**.
    4. Assign a number for the display order.
    5. Select **Active**.
5. In the Activity Status Information section, define the statuses that are relevant for tracking.
    1. For Activity Type Status Field, select **Email Status**.
    2. For Activity Type Scheduled Status List, enter Scheduled.
    3. For Activity Type Status List, enter Sent
6. Save your changes.

## Provider Activity Measure Type: Custom Object

Track any activity of your choice by defining provider activity measure types for custom objects.

The following steps help you track a custom object called Meeting Product. Use the steps as an example to set up your own configurations.

As a prerequisite, create the following custom objects and fields.

Meeting Product: A custom object that represents the activity you want to track, and contains following fields that are relevant for the provider activity measure type.

- A picklist field (Channel) to represent activities. The picklist values are On Premise and Virtual.
- A picklist field (Status) that represents the statuses of the activity. The picklist values are Planned and Completed.
- A date and time field (Meeting Start Date) that indicates the date and time the meeting starts.
- A text field, 18 characters long, configured as an External ID, that stores the 18-character Salesforce record ID of the associated Territory2 record (Territory).
- A lookup relationship to the custom Meeting object (Related Meeting).

Meeting Member: Represents a custom object that has a lookup to an account and is a child of the custom Meeting object.

Meeting: Represents the parent of the custom Meeting Member object.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Plans**, and then select **Activity Plan Administration**.
3. To create a provider activity measure type, click **New**.
4. On the New Provider Activity Measure Type window, under General Information, complete the fields as needed.
    1. For Activity Object, select the custom object you created.
        
        For example, select Meeting Product.
    2. Enter a custom label and API name for the activity type.
        
        For example, enter Meeting for Product as the label. The API name is automatically populated.
    3. For Activity Type Field, select the sub-type of activity that you want to track.
        
        For example, select Channel.
    4. For Activity Type Field Value, enter the value representing the activity that you want to specifically track
        
        For example, enter On Premise.
    5. For Activity Account Field, select a field that has an indirect lookup relationship with the Account object, or select any text field that stores an external identifier of an account.
        
        For example, select Related Meeting.
        
        The Meeting Product's Related Meeting field looks up to the Meeting object. The Meeting object is the parent of the Meeting Member object which has a lookup to the Account object.
    6. For Activity Territory Field, select the text field that stores the territory's record ID.
        
        For example, select Territory.
        
        Custom objects don't support a lookup field to the Territory object. Configure the field as an External ID so that it's available for selection here.
    7. For Activity Type Date Time Field, select the date time field that stores information about when the activity occurred.
        
        For example, select Meeting Start Date.
    8. Assign a number for the display order.
    9. Select **Active**.
5. In the Activity Status Information section, select the statuses that are relevant for tracking the activity.
    1. For Activity Type Status Field, select **Status**.
    2. For Activity Type Scheduled Status List, enter Planned.
    3. For Activity Type Status List, enter Completed
6. Add advanced configurations when the custom activity object doesn’t directly reference the Account field.
    1. For Level 1 Related Account Object, select the related object that contains the Account field.
        
        For example, select Meeting Member.
    2. For Account Field On Account Object, select the field in the related object that has a lookup to the Account object.
        
        For example, select Account.
    3. For Activity Parent Object, select the parent object associated with the activity.
        
        For example, select Meeting.
    4. For Activity Parent Object Relationship Field, select the field on the activity object that has a lookup to the parent object.
        
        For example, select Related Meeting.
7. Save your changes.