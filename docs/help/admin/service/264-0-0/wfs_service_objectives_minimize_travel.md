---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ae257ea766a95afa76a712622c03c224a944f243378a5f61a188145e72cbe81
title: "Workforce Scheduling Service Objective: Minimize Travel"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_service_objectives_minimize_travel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_minimize_travel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f5c1994b669e73a2d65c48878ea04497b3b62587fe4ee47d8c682ab1c3af9c
description: Use the Workforce Scheduling Minimize Travel objective to reduce the total amount of travel time added to the schedule to maximize productivity and profitability. This service objective grades candidates higher when they can reach the appointment with less driving. This objective is relevant for field scheduling only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Service Objective: Minimize Travel

Use the Workforce Scheduling Minimize Travel objective to reduce the total amount of travel time added to the schedule to maximize productivity and profitability. This service objective grades candidates higher when they can reach the appointment with less driving. This objective is relevant for field scheduling only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Include this objective to control how much you trade off other scheduling preferences like scheduling as soon as possible, to minimize the overall time spent on travel.

During schedule creation, the objective calculates the amount of travel time added to the schedule. Added travel means the objective considers the difference in total travel time between the old schedule and the new schedule. For example, if a new appointment needs to be scheduled, and three options for the appointment exist.

- Option 1: Overall travel time added to the schedule is 4 minutes.
- Option 2: Overall travel time added to the schedule is 30 minutes.
- Option 3: Overall travel time added to the schedule is 132 minutes.

Of the three options, option 1 is preferred because the difference in travel time between the old schedule and this option is the lowest of the available options (4 minutes).

If you don’t want the objective to consider travel to and from home in travel calculations, you can select to exclude home base travel. Excluding home base travel can improve response speed and ensure the service resource with the shortest travel time to the site is dispatched, regardless of their home base location at the start or end of their shift. This capability is critical for high-urgency industries like Roadside Assistance and Ambulatory Services, where quick arrival to a site outweighs the additional travel time for a resource to return home. With home base travel, the engine calculates the total travel increase for the entire day—including the return trip home—which can penalize the closest resource if their home base is far from the site. By excluding home travel, the engine focuses solely on the travel between service appointments, ensuring the closest resource is dispatched.

To exclude travel to home, travel from home, or both from the Minimize Travel service objective’s calculations, add the **Exclude Travel To Home Base** and **Exclude Travel From Home Base** options to your Minimize Travel service objective page layout.

Each second of added travel time is penalized. For example, 120 minutes of travel is scored better than 150 minutes of travel. The penalty value is calculated as X minutes of added travel time divided by a 120-minute scale. (Travel time greater than 120 minutes is still graded on a 120-minute scale, so for example, 150 minutes of travel are penalized more than 130 minutes of travel.) The total penalty points are multiplied by the weight of the Minimize Travel objective in the scheduling policy to determine the resulting score of the schedule for that appointment.

#### See Also

- [Create and Manage Service Objectives in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_manage.htm&release=264.0.0&type=5 "Add service objectives to a scheduling policy to represent your business priorities. The scheduling engine grades candidate schedules against the objectives you assign and their relative weights.")