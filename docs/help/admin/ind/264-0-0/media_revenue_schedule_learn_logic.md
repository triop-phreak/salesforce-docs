---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e82f4dfeb6a3b0f28af96755f5943fcba2e077e9d1904f1414a6cfbdb8b5081
title: Logic for Generating Revenue Schedules and Calculating Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_learn_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fba98b7f1c3d97bfdfb0a7c9f23d5b8ccbc5fceef21b71fd04f5265d9daa350
description: Learn about the logic that's used to generate schedules for opportunity products and to calculate the adjusted amounts based on the actual revenue realized during order execution.
products:
  - Media
release: "264"
---
# Logic for Generating Revenue Schedules and Calculating Adjustments

Learn about the logic that's used to generate schedules for opportunity products and to calculate the adjusted amounts based on the actual revenue realized during order execution.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

The process of generating a new revenue schedule can handle up to 400 opportunity line items and a time range of 12 months. Revenue schedule re-generation is designed to handle up to 350 opportunity line items and a time range of 12 months. The Adjust Amounts feature can handle up to 400 opportunity line items and a time range of 12 months. These limits ensure accuracy and reliability.

- **[Revenue Schedule Generation Logic for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic_generation.htm&release=264.0.0&type=5)**  
    Sales teams can generate different types of revenue schedules based on their requirements. For example, sales teams can generate revenue schedules based on either the broadcast or the Gregorian calendar, and can decide whether opportunity product budget is split across opportunity product schedules equally or in proration. Learn about how Media Cloud generates schedules and calculates budgets for different configurations.
- **[Adjusted Amount Calculation Logic for Revenue Schedules for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic_adjustment.htm&release=264.0.0&type=5)**  
    When orders are executed, the actual amounts can differ across months. Based on either of the booked, delivered, and billed amounts from previous months, the sales team can automatically get the adjusted amounts for the future schedules. Learn about how adjusted amount is calculated in different scenarios.