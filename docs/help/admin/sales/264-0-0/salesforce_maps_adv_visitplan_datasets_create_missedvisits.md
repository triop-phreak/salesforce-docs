---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d71b936c07cfa70eddf74a9a7e191070fd962f21a9d4325cf4c316b8ae4826d7
title: Reschedule Missed Visits in Salesforce Maps Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_datasets_create_missedvisits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_missedvisits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24a1515c1de645d69d6f11e08a70cda8ba55387848efbf848825ea9fc03d52bc
description: To reschedule missed visits during route optimization, specify how your reps log completed visits.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Reschedule Missed Visits in Salesforce Maps Advanced

To reschedule missed visits during route optimization, specify how your reps log completed visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. In the dataset wizard, from the Visit Object list, select the object that indicates that a scheduled visit is complete. This object can be the output (calendar) object or another object that has a lookup relationship with the routable object.
2. From the Lookup Field to Visited Object list, select the field that relates the object to the routable object.
    
    ![Page showing Task as the Visit Object and other fields related to filtering completed visit records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/dataset5.png)
3. From the Visit Date list, select the date or timestamp field that indicates when a visit was completed.
4. From the Assignment Field list, select the field that represents the user who completed the visit.
    
    If you have multiple reps visiting the same account but with different visit frequencies, select Created by ID as your assignment field. When you select Created by ID, Salesforce Maps Advanced matches the rep with the visit plan that they’re assigned to and applies their visit to the appropriate visit requirement.
    
    For example, suppose you have a sales rep and a merchandiser who visit the same accounts at different timeframes. You want the sales rep's visit to be counted towards sales visit targets, not merchandiser visit targets. To track visits by user, select Created by ID as your assignment field.
5. Under Field Filters, add filter criteria to narrow down the records representing completed visits that you want to include in the dataset.
    
    For example, after reps log a visit, they create a task with a subject starting with “Check In At.” So, you specify Task as the visit object. You have a Related To ID field that looks up to your routable object, so you specify Related To ID as your lookup field. Under Field Filters, you specify Subject contains Check In At.
6. Click **Next**.
    
    Tooltip settings appear in the dataset wizard.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_example.png)

Example

The custom output object for your visit plan is based on the Consumer Goods Visit object. When reps complete a visit, they set the Status to Completed. You include this criteria as a filter to ensure that these visits count towards visit targets when the rep generates routes.