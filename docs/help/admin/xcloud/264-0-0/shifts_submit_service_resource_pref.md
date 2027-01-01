---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb16e75b87494c9d6bcb8acdfc6526bd04195d18cd55558cfc87adbed7efe5d5
title: Submit a Service Resource Preference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_submit_service_resource_pref.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_submit_service_resource_pref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8ccf3e49939c81580e897fb88ceaf04c4d60406a22e22b54799390737ba32a
description: Service resource preferences allow you, the worker, to take ownership of your schedule. Submit a service resource preference that reflects the hours that you'd like to work. When planners schedule shifts, the scheduling tools consider your preferences.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Submit a Service Resource Preference

Service resource preferences allow you, the worker, to take ownership of your schedule. Submit a service resource preference that reflects the hours that you'd like to work. When planners schedule shifts, the scheduling tools consider your preferences.

**Create Operating Hours with Time Slots**

Create an Operating Hours record with the days and times that you prefer to work.

1. Open **Operating Hours** from the App Launcher.
2. Click **New**.
3. Name your operating hours, and select a time zone.
    
    Shift Scheduling and Frontline Workforce Management support time zones based on full hours, such as GMT+9:00, but not GMT+9:30.
4. Save your changes.
5. Click **Related**.
6. In the Time Slots related list, click **New**.
7. Select the day of the week. Each time slot represents a day of the 7-day week.
8. Fill in the rest of the details for that day.
9. Save your changes.
10. Repeat these steps for each day of the week that's included in the operating hours.
    
    Use **Clone** to duplicate the same hours for a different day.

**Create a Service Resource Preference**

A service resource record represents each worker. You can set one associated service resource preference in your service resource record.

1. Open **Service Resources** from the App Launcher.
2. Click the name of your own service resource.
3. Click **Related**.
4. Find the Preferences list, and click **New**.
5. Select the operating hours that you'd like to work. You have the option to create a set of operating hours when you click the dropdown.
6. Choose a start date for your preferred schedule. If you'd like this preference to continue indefinitely, leave the End Date field blank.
7. Save your changes.