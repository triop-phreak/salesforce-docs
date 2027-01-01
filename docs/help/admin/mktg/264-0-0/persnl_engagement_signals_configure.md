---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c58193990c6d8b103b7e5f16ffcb7e4afc7faa9b609a83f1737673b5797ba44
title: Configure an Engagement Signal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_engagement_signals_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e48acdea80ed88a1e29ac2161715be2ddd7f26fcc4623e78915a2a422075c56
description: Engagement signals are configured using a primary engagement data model object (DMO). You then use mapped DMO fields to identify and track individual and account-level engagements.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure an Engagement Signal

Engagement signals are configured using a primary engagement data model object (DMO). You then use mapped DMO fields to identify and track individual and account-level engagements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10044e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10044e38 ">To configure engagement signals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10044e38 ">Engagement Signals</td>

          </tr>
        </tbody>
      </table>

When creating and using engagement signals, keep these considerations in mind.

- Engagement signals are used when configuring various Salesforce Personalization features. These features include custom recommender objectives, custom attribution models, and personalization experiments. We recommend that you define engagement signals before configuring these features.
- You can configure engagement signals using only DMOs categorized as Engagement.
- You can select from only mapped DMOs and DMO fields.
- You can configure an engagement signal using the fields of the primary DMO and related DMOs with a cardinality of one-to-one or many-to-one.
- If you choose to configure an engagement signal using fields from a related DMO, you can use fields from only one related DMO.
- You must specify a value for the item identifier if you plan to use the engagement signal in custom objective-based recommenders.
- By default, a count-based engagement signal metric is created for each engagement signal that you configure. This count metric provides insights on how individuals are interacting with personalized content.

To configure an engagement signal:

1. From the App Launcher, search for and select **Engagement Signals**.
2. Click **New**.
3. Choose how you want to get started.
    - To create the engagement signal from scratch, select **Manual Setup** and click **Next**.
    - To import an engagement signal from an installed data kit, select **Use a Data Kit** and click **Next**.
4. For the Manual Setup configuration method:
    1. Select the data space that contains the DMO you want to use as an engagement signal source.
    2. Select an engagement DMO to use for your engagement signal tracking. The Engagement Data Model Object menu presents only DMOs in the data space that are mapped and of the category Engagement.
    3. (Optional) Select the checkbox to make this engagement signal available in flows. Related object fields are unsupported in flows. Selecting this checkbox excludes any related objects from being selected as the engagement DMO. When selected, this option enables use of the engagement signal for both Salesforce Personalization as well as Marketing Cloud Next automation-event-triggered flows.
    4. Click **Next**.
    5. Select the fields from the DMO, or from one related DMO, to use to define the new engagement signal. Only mapped fields are provided as selectable options.
        
        | identifier | description |
        | --- | --- |
        | User Identifier | Select a general user identifier for the engagement signal. This value is often an identifiable field from the DMO that you're using for the engagement signal, like an email address, address, phone number, or some other user identifier field. |
        | Timestamp Identifier | Select a timestamp identifier that you want the engagement signal to use. For example, a date or time value that you want the engagement signal to capture when an engagement occurs. |
        | Item Identifier | Select an item identifier that the engagement signal can use to better isolate the engagement. For example, a specific item or data point that you want the engagement signal to use when determining a specific individual engagement. |
        | Event Identifier | Select a unique event identifier for the engagement signal. This selection enables you to group identical engagements and eliminate duplicate records. |
    6. Click **Next**.
    7. Define how events are counted.
        
        By default, each engagement event is counted as a single, discrete event. However, you can choose to combine discrete engagement events, using added fields to uniquely identify them, and count them as a single event.
        
         
        | Option | Description |
        | --- | --- |
        | Count each event as a discrete engagement signal | Events are counted as individual occurrences, even if the same person triggers the same event each time. For example, total email clicks. |
        | Define added fields to group repeat events, and count them as one signal | Repeated events are identified using added fields, combined, and counted as a single event. For example, you can define a unique email click as a combination of an individual ID, email bulk message ID, and a click event. |
    8. If you select the option to group repeat events using additional fields, select the fields that you want to use to uniquely identify the event occurrence.
        
        For example, you can add fields to further define what makes an event unique. These fields can include individual IDs, personalization-focused IDs, specific product IDs or descriptions, and so on.
5. For the Use a Data Kit configuration method:
    
    1. Select a data space.
    2. Search for or select a data kit to view its contents.
    3. Select the engagement signal to import.
    4. Click **Next**.
    5. (Optional) Select the checkbox to make this engagement signal available in flows. Related object fields are unsupported in flows. Selecting this checkbox excludes any related objects from being selected as the engagement DMO. When selected, this option enables use of the engagement signal for both Salesforce Personalization as well as Marketing Cloud Next automation-event-triggered flows.
    6. Proceed through the confirmation screens until you reach the filters page, and then define your conditions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note
    
    - Before installing from a data kit, verify that the required data model objects (DMOs) and field mappings exist in the org.
    - Only unmanaged data kits are available for this configuration method. If no unmanaged data kits contain the object, create it manually.
6. (Optional) Define filters to better identify specific engagements. By default, no filters are used and the engagement signal applies to all engagements as defined, and using the field selections made.
    1. Click **Add Condition**.
    2. Select an option from **Condition Requirements**.
        
         
        | Option | Description |
        | --- | --- |
        | All Conditions Are Met | If all conditions are met for an individual, the engagement is captured. This selection uses the AND operator. |
        | Any Conditions Is Met | If any one of the conditions is met for an individual, the engagement is captured. This selection uses the OR operator. |
    3. Choose a filter resource.
        
        Select an object and field that you want to use to filter engagement options. The filter resource is a field associated with the DMO, or the related DMO, that you selected as the engagement object.
    4. Configure the operator and value that you want to use for this filter.
        
          
        | Operator | Supported Data Type | Description |
        | --- | --- | --- |
        | Is Equal To | All | Matches a provided string. |
        | Is Less Than | Number, Percent, Currency | Matches values that are lower than the specified value. |
        | Is Less than Or Equal To | Number, Percent, Currency | Matches values that are lower than or equal to the specified value. |
        | Is Greater Than | Number, Percent, Currency | Matches values that are higher than the specified value. |
        | Is Greater Than Or Equal To | Number, Percent, Currency | Matches values that are higher than or equal to the specified values. |
        | Is Not Equal To | String, Number, Percent, Currency | Excludes the specified value. |
        | Has No Value | All | Evaluates for a null or missing value. |
        | Has Value | All | Evaluates for any existing value. |
    5. (Optional) Add more conditions to continue defining the engagement.
7. Name the engagement signal.
    
    The API name is auto-generated.
8. Save your work.

#### See Also

- [Example Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples.htm&release=264.0.0&type=5 "Salesforce Personalization provides several standard engagement DMOs that you can use when creating engagement signals. Use these examples to recreate engagement signals to track individual and account-level engagement with your personalizations, or use them to familiarize yourself with how to construct your own engagement signals.")
- [Create a Custom Objective](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_objective.htm&release=264.0.0&type=5 "Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.")
- [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.")
- [Engagement Signal Metrics and Compound Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_and_comp_metrics.htm&release=264.0.0&type=5 "Create additional metrics or compound metrics to track and view how individuals are interacting with your personalized content.")