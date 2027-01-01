---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 284185115b481220f91e36552ad3058fc1077deddf7f6561be58bbdd3080bcb6
title: Select a Calendar Object for Output
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30dc52d00709f5388fefe3254531fa0d3a2be27be26e1093d5cc65a9c510d917
description: In Salesforce Maps Advanced, standard event or custom object records are the output from route generation. For example, if the Event object is the calendar object, then events appear on your reps' calendars after reps generate routes.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Select a Calendar Object for Output

In Salesforce Maps Advanced, standard event or custom object records are the output from route generation. For example, if the Event object is the calendar object, then events appear on your reps' calendars after reps generate routes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. On the Maps Advanced Visit Plans tab, in the New Plan wizard, click **Set Up Calendars**.
2. Below the object that you want to use as output for your visit plan, click **Use this object**.
    
    ![Set Up Calendars page showing Event object selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/calendar_object.png)
3. Click **Next**.
    
    Prioritize Data Sets appears in the visit plan wizard.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_example.png)

Example

The output for your visit plan is Consumer Goods visit records. You create a custom object based on the Consumer Goods Visit object and select that object as your calendar output object.

#### See Also

- [Creating a Custom Output Object for Visits](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput.htm&release=264.0.0&type=5 "Set up Salesforce Maps Advanced to create events on reps’ calendars as the output of creating routes. If you don’t want to use events to represent visits, create a custom output object. For example, you can create a custom output object based on visits in Consumer Goods.")
- [Configure Salesforce Maps Schedule](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_schedule_configure.htm&release=264.0.0&type=5 "Maps Schedule works through the Salesforce Calendar and integrates with the same calendar-sync options that your org already uses.")