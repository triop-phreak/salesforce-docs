---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c30e4c42efcf2f0c5fdf5bcacfcc5b5026876a9e35f3b7d0d01761cceb55535c
title: Viewing Schedules That Use a Private Location
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-functional-monitoring/afm-view-schedules-private-location.md
canonical_url: https://docs.mulesoft.com/api-functional-monitoring/afm-view-schedules-private-location
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 727a82c8461478282b2bf737f2cfb3b60a6326ae401f90621e2aeaef40022373
description: MuleSoft Documentation Site
products:
  - API Functional Monitoring
latest: true
---
---
product: API Functional Monitoring
---

# Viewing Schedules That Use a Private Location

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can view the number of schedules that use a private location.

When initially specifying the private location, a test run worker associated with the schedule is
created in that location. Viewing the location shows how many workers are running.

## View the Schedules That Use a Private Location

1.  Display the list of locations by opening **Location Manager** from the homepage.

2.  Click the **Private Locations** tab.

3.  Select a private location.

    The list of schedules that use the private location appears. Each schedule displays the
    following information:

    - The name of the monitor that the test is defined in

    - The interval at which the test is run

    - The configuration used when running the test
