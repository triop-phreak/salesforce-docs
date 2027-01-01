---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33d3928f5db19bff74aae0aa86f0cb91e8d0dafeedf19d5a116cdafd8317134b
title: Creating Datasets for Generating Routes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_datasets_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4a4c87678b4f2710e505f1db881c7949119e22ffd2d14150449376fad290970
description: To generate routes in Salesforce Maps Advanced, every visit plan requires at least one dataset. If your visit plan has customer groups with different visit requirements, create additional datasets that represent those customers. For example, you have reps who visit both leads and accounts, so you create separate datasets that represent them in your visit plan.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Creating Datasets for Generating Routes

To generate routes in Salesforce Maps Advanced, every visit plan requires at least one dataset. If your visit plan has customer groups with different visit requirements, create additional datasets that represent those customers. For example, you have reps who visit both leads and accounts, so you create separate datasets that represent them in your visit plan.

1. **[Name Your Dataset and Select a Routable Object](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_name.htm&release=264.0.0&type=5)**  
    To generate routes in Salesforce Maps Advanced, every dataset in a visit plan requires a routable object. Routable object records represent the customer locations reps visit, such as accounts.
2. **[Select Routable Records and Assign Users](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_assign.htm&release=264.0.0&type=5)**  
    In your Salesforce Maps Advanced dataset, select the records you want to route and indicate the field to determine the user responsible for visiting customer locations. For example, an account rep or merchandiser user.
3. **[Specify Visit Frequency, Duration, and Visit Windows](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_requirements.htm&release=264.0.0&type=5)**  
    In Salesforce Maps Advanced, specify your visit requirements manually or get them from fields in a routable object.
4. **[Accommodate Prescheduled Visits](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_events.htm&release=264.0.0&type=5)**  
    If reps have appointments on their calendars that Salesforce Maps Advanced didn’t generate, you can include them when you generate routes. Including prescheduled visits in the visit plan ensures that they count towards reps’ visit targets.
5. **[Reschedule Missed Visits in Salesforce Maps Advanced](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_missedvisits.htm&release=264.0.0&type=5)**  
    To reschedule missed visits during route optimization, specify how your reps log completed visits.
6. **[Show Waypoint Tooltips on Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_tooltips.htm&release=264.0.0&type=5)**  
    When reps view their routes in Salesforce Maps Advanced, you can display additional information in waypoint tooltips. Waypoints are output records, such as visit records, that appear on reps' schedules and routes.
7. **[Specify Default Output Record Values](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_defaultoutput.htm&release=264.0.0&type=5)**  
    To create more comprehensive, detailed output records, specify default field values for the records that the visit plan creates in Salesforce Maps Advanced.
8. **[Specify Promotional Periods](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_promotion.htm&release=264.0.0&type=5)**  
    To support customer promotions in Salesforce Maps Advanced, prioritize visits to customers within a particular timeframe. This timeframe is in addition to the visit frequency requirements specified in the dataset. By default, one additional visit is scheduled to the customer location during the promotional window.