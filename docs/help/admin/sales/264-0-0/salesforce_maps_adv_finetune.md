---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f561e2e6922d0e19dbe8383260198ec65555ac8cf2dab416a5436f8ec25a0b1
title: Fine-Tuning Your Routing Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c32102129448208eb1948a0ac0d99960b0fbb6bdd9490426d9a4fd825705bac5
description: To streamline your business processes, refine your routing implementation after you set up Salesforce Maps Advanced and create a visit plan. For example, create predefined visit windows for chains and franchises and then share them with your reps to apply to their accounts.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Fine-Tuning Your Routing Implementation

To streamline your business processes, refine your routing implementation after you set up Salesforce Maps Advanced and create a visit plan. For example, create predefined visit windows for chains and franchises and then share them with your reps to apply to their accounts.

- **[Considerations for Scheduling Visits and Events](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_vistis_events_considerations.htm&release=264.0.0&type=5)**  
    Anticipate scheduling behaviors when you optimize visit plans in Salesforce Maps Advanced.
- **[Considerations for Optimizing Overlapping Records](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_route_optimization_considerations.htm&release=264.0.0&type=5)**  
    Reduce record lock errors when Salesforce Maps Advanced optimization jobs update the same parent account records.
- **[Prevent Certain Events from Appearing on Schedules](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_preventevents.htm&release=264.0.0&type=5)**  
    Reduce the noise and show only the things that matter when you schedule appointments in Salesforce Maps Advanced. Flag private and all-day events that you don’t want to schedule.
- **[Optimize Visits for the Future in Salesforce Maps Advanced](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_futurevisits.htm&release=264.0.0&type=5)**  
    After updating your active visit plan, push the changes to your reps' schedules on a future date to avoid disturbing their near-term visit schedule.
- **[Create Shared Visit Windows for Individual Routable Object Records](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_visitwindows.htm&release=264.0.0&type=5)**  
    Help your sales reps save time and honor customers’ visit windows by creating shared visit windows for chains and franchises. For example, as a sales and service operations manager, you create windows in Salesforce Maps Advanced that restrict visits to begin and end during certain time frames. Your reps apply those visit windows to the accounts that they sell to and serve.
- **[Set Up Visit Window Selection for Specific Routable Object Records](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_visitwindows_lookup.htm&release=264.0.0&type=5)**  
    Make it easy and intuitive for your reps to link a visit window to a customer by creating a lookup relationship and a menu option on the record page layout. If reps don't set visit windows at the record level, then Salesforce Maps Advanced uses the visit window in the visit plan when generating routes.
- **[Verify That Scheduled Batches Are Running](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_batch.htm&release=264.0.0&type=5)**  
    If you're unsure whether your Salesforce Maps Advanced data is being kept up to date through scheduled batches, check the status of the scheduled job in Setup.
- **[Track Route Optimization Status](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_errors.htm&release=264.0.0&type=5)**  
    As a manager, monitor the progress of your reps’ route optimization by using the Maps Advanced Route Template User object. Verify the last time that your reps' routes were optimized in Salesforce Maps Advanced, and identify errors.
- **[Check Optimization Status in Your Calendar](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_errors_reps.htm&release=264.0.0&type=5)**  
    As a rep, monitor the progress of your route optimization through your Salesforce Maps Advanced calendar. Check the last time that your routes were optimized and identify errors.