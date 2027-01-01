---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ec3a4650cd6d3b4f60663a5fa2f968805eb8d2841e4022917ce70117ff608b
title: Set a Future Time for OM to Process an Orchestration Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_a_future_time_for_om_to_process_an_orchestration_item_232269.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_a_future_time_for_om_to_process_an_orchestration_item_232269.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7e0b22311a94e1ce2d898a9053565d85fb5bf8e31b9f30828733536bac4125
description: Edit the Process After field on any callout or auto task Orchestration Item definition to have OM process that item at a specified time, rather than as soon as any prerequisite items have completed. For example, you can delay billing or cancellation of a service until the end of the month.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set a Future Time for OM to Process an Orchestration Item

Edit the **Process After** field on any callout or auto task Orchestration Item definition to have OM process that item at a specified time, rather than as soon as any prerequisite items have completed. For example, you can delay billing or cancellation of a service until the end of the month.

Before You Begin

OM Standard only: You must do the following two things before OM will respect the future time that you set (you probably did these things after upgrading or installing Spring '21):

- Enable the `OrchFutureDatedItemsJobsEnabled` custom setting.
- Schedule the Future-Dated Task job in the XOM Admin panel: See [OM Standard Only: Schedule the Future-Dated Task Job](https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__schedule_the_future_dated_task_job.htm&release=264.0.0&type=5 "Order Management allows you to set a time in the future when OM will process an orchestration item (for example, the beginning of the next month). Before you can do so, you have to start (or schedule) the job that looks for those future-dated items.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This functionality is available for callouts and auto tasks only.

If you're defining an orchestration item before the order has been submitted, then see the numbered steps that follow.

If you're changing an orchestration item after an order has already been submitted, then change go to that orchestration item itself (not the definition) and make the change there.

1. Open the Orchestration Item Definition window.
2. In the Process After field, set the time to process the item, using one of the following methods:
    
    - Order Management Standard only: Use Apex code: Enter the following string and save it (don't worry that it's not the right date. You need something there, but you'll override it with your Apex code): `2021-01-24T12:00Z`
        
        After the string is saved in that field, you're finished with the **Process After** field. Next, write some Apex code as you normally would to act on an orchestration item. For example, you can put the following code in a custom autotask to process an item 7 days in the future:
        
        ```
        vlocity_cmt__OrchestrationItem__c orchestrationItem = <find the required orchestration item>;
        orchestrationItem.vlocity_cmt__ProcessAfter__c = datetime.now()+7;
        update orchestrationItem;
        ```
    - Enter a call to use a date from a different attribute on the associated order item or fulfillment request line. In the attribute being called, set the date with the ISO date format, but in the **Process After** field use the following syntax:
        
        - Order Management Standard: `dateFromDotNotation:OrderItem.AttributeValue.<Attribute_Code>`
        - Order Management Plus: `dateFromDotNotation:'OrderItemId__c.CharacteristicValues.<Attribute_Code>'`
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
            
            Note `dateFromDotNotation` does not support Attribute Codes that start with digits.
        
        Enter a time and date for the item to be processed, using the ISO date format. For example, `2019-10-31T12:00Z`. For more information on ISO date formats, see [ISO\_ZONED\_DATE\_TIME](https://docs.oracle.com/javase/8/docs/api/java/time/format/datetimeformatter.html#iso_zoned_date_time).
    - Enter the following string to have the item be processed the moment that the next month begins: `firstMomentOfNextMonth()`
3. Click **Save**.

OM checks the **Process After** field, and if it's populated and the date is in the future, then the task goes into **Scheduled** state. So if custom apex updates the Process After field of a Pending task, no other actions are required.

If the task is already in the **Ready** state, and the external process updates the **Process After** field, the the item moves to the **Scheduled** state.

**Scheduled**