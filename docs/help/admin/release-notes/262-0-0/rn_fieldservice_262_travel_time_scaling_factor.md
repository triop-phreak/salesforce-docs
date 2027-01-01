---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d7f411db346742d44dddefcd9fa8e34bffd3b095a7af95f760642c8ecbab334
title: Improve Schedule Accuracy with Customizable Travel Time Estimates for Trucks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_262_travel_time_scaling_factor.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_travel_time_scaling_factor.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3842a63e6f8e662254a51b19ab0754d6e9d11116a113d8acc1419ac5c015e5dc
description: Enhance scheduling precision and tailor how your mobile workers navigate unique routes by applying a Travel Time Scaling Factor to your truck travel mode profiles. While standard truck routing provides a robust foundation, this enhancement lets you fine-tune travel estimates for commercial vehicles based on your specific operational conditions, such as slower acceleration, lower speed limits, and complex road conditions. Align your commercial vehicle ETAs with real-world travel times to suit your needs for better customer satisfaction.
products:
  - Cross Cloud
release: "262"
---
# Improve Schedule Accuracy with Customizable Travel Time Estimates for Trucks

Enhance scheduling precision and tailor how your mobile workers navigate unique routes by applying a Travel Time Scaling Factor to your truck travel mode profiles. While standard truck routing provides a robust foundation, this enhancement lets you fine-tune travel estimates for commercial vehicles based on your specific operational conditions, such as slower acceleration, lower speed limits, and complex road conditions. Align your commercial vehicle ETAs with real-world travel times to suit your needs for better customer satisfaction.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**How:** In Setup, go to Field Service Settings and verify that Enhanced Scheduling and Optimization is enabled. On the Travel Modes tab, create or edit a Light Truck or Heavy Truck profile. Enter a **Travel Time Scaling Factor** between 0.1 and 10. For example, a factor of 1.2 increases estimated travel time by 20%, while 0.9 decreases it by 10%.

#### See Also

- [_Salesforce Help_: Set Up Travel Modes](https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_set_up.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Travel Modes for Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_create.htm&type=5&language=en_US)