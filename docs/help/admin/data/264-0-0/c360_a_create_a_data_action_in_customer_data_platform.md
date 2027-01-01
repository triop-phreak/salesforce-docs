---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8253c2adb634691f0bcfd3498f67b97d9ff9cb66498bdb0ec436b663d37a6fa8
title: Create a Data Action in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_data_action_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_action_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 606a2e3f80705391e8dea924e3b3c5dc5d6a902d732d3d07441a4185a32a0f34
description: Use a data action to send an alert or event to targets such as Salesforce Platform, Webhook, or Marketing Cloud Engagement, or Amazon Kinesis. Create the data action to focus on near real-time events and insights at different levels, including the channel, product, account, service, or individual.
products:
  - Data 360
release: "264"
---
# Create a Data Action in Data 360

Use a data action to send an alert or event to targets such as Salesforce Platform, Webhook, or Marketing Cloud Engagement, or Amazon Kinesis. Create the data action to focus on near real-time events and insights at different levels, including the channel, product, account, service, or individual.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d81694e59">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81694e59 ">To create a data action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81694e59 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Actions tab, click **New**.
2. Choose to create a data action from scratch or import from data kits and packages.
3. Select the data action target, and click **Next**. If the selected data action target is in the draft state, the data action also moves to a draft status.
4. Select a data space.
5. Select either a data model object (DMO) or calculated insight object (CIO) type. For Marketing Cloud Engagement targets, the selected object type must be from the Marketing Cloud data stream.
    
    If there are multiple Marketing Cloud Engagement instances (EIDs) and the subscriber key is from a CIO, add the Field API Name “DataSource\_\_c” to your expression when creating the CIO.
6. Select a primary object, and click **Next**.
    
    To trigger a data action when change events are identified, select a DMO, CIO, or an accelerated DMO that’s linked to an external data lake object (DLO), such as Amazon Redshift, Google BigQuery, Snowflake, or Databricks. If you select an accelerated DMO, verify that the acceleration process is complete. If you select a DMO, make sure that the primary key field of the DLO is mapped to the DMO.
7. For Amazon Kinesis targets, select a partition key which is an identifier used to route data records to specific shards in Kinesis data stream.
8. To enrich your data action, select a related object.
    
    A DMO or a data graph mapped to an external DLO is available as a related object. For an object to appear as a related object in a data action, the primary object must have either a many-to-one or one-to-one relationship with the related object.
    
    1. If you use a DMO as a related object:
        
        - Add up to 10 related attributes to your data action. Data 360 uses an inner join between the primary object and the related object to retrieve related attributes. The data action sends rows only when a matching record exists on the related object.
        - Select a subscriber key value. A subscriber key is the unique identifier of a message recipient in Engagement. It determines the email address to use for communication.
        - Include the cdp\_sys\_record\_currency field when selecting a currency data type. Without this field, Data 360 treats the currency attribute as a number.
    2. If you use a data graph as a related object:
        
        - Select the related object lookup path where the data is available. You can’t select attributes individually, as the entire payload is sent to the data action target.
        - For a Marketing Cloud Engagement data action target, configure the data extension to store the data action payload. See [Configure a Data Extension to Store a Data Action Payload.](https://help.salesforce.com/s/articleView?id=data.c360_a_data_extension_data_action_payload.htm&language=en_US) .
9. Select an event rule and an action rule.
    
    An event rule chooses the record change that can start the data action. Select one or more of these rules: Record Created, Record Updated, or Record Deleted. An action rule sets the conditions that the changed record must meet before the data action sends an event. Join conditions with AND when the record must meet every condition, or with OR when the record can meet any condition.
    
    For example, select Record Updated to act on a change to an existing record. Then add an action rule that the Status attribute is equal to Closed. The data action sends an event only when an existing record’s status changes to Closed.
10. To add more conditions, click **Add Condition**.
11. Select the object, attribute, and operator, and enter a value that can trigger the data action.
12. For orgs where multicurrency option is enabled, select a currency for the data action target. Your output data reflects the selected currency.
13. Select when to trigger the data action for the Record Updated event rule.
    
    The Trigger Data Action for Updated Records option is available only if you select the Record Updated event rule. If any action rule condition uses a change operator such as Has Increased or Is Changed, you can’t change the Trigger Data Action for Updated Records setting. To change this setting, remove all change operators from the conditions.
    
    ![Trigger Data Action for Updated Records option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_trigger_data_action_for_updated_records_option1.png)
14. Click **Next**.
15. Enter the action name.
    
    The Action API Name field is automatically populated.
16. Click **Save and Publish**. You can view your data action on the record home page.
    
    - If the primary object is the output of a batch data transform and the output write mode is Replace, a Record Created event rule runs only for records that are new in the output. Records that were already in the previous output don’t trigger the data action when the transform runs again.
    - Data actions created by integration users, such as a Copy Fields enrichment or Data Cloud-triggered flow using Flow Builder, are read-only. You can’t delete, disable, or edit these data actions.
    
    After you create the data action, it takes about 15 minutes to complete the configuration. It then sends the events in near real-time and is triggered only when a row is added, updated, or deleted in the primary object. For subsequent changes, the event is triggered immediately.

- **[Supported Operators for Event and Action Rule Conditions](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_operators_for_event_and_action_rules.htm&release=264.0.0&type=5)**  
    To trigger a data action, you can select one or more event rules based on the record actions and specify when to publish data using OR and AND conditions.
- **[Monitor the Event Activity of a Data Action](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_event_activity_data_action.htm&release=264.0.0&type=5)**  
    Track key metrics for a data action, such as events identified, processed, published, and failed in the Event Activity dashboard. Get enhanced visibility into your data as it moves through the data action pipeline in near real time. This gives you transparency around the volume of events and data delivery.

#### See Also

- [_Salesforce Help_: Caching or Acceleration in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&language=en_US)