---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5705ccde8d7428888c1026c2e1b3d604367a15139f0bca8ed4e09f7e1304a58f
title: Schedule Appointments with a Dummy Resource and Reassign to Actual Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/build-custom-apps/usecase11/uc11-schedule-appt-with-dummy-resource-and-reassign-to-actual-resource.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-schedule-appt-with-dummy-resource-and-reassign-to-actual-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2effbf8cff5f66b2baf525e314ee0e4f6efc0dc933db520d276445dcf298894b
products:
  - Scheduler
---

# Schedule Appointments with a Dummy Resource and Reassign to Actual Resources

Learn how to create concurrent appointments by using a dummy resource and to reassign the appointments to actual resources later in scenarios where appointments are scheduled before actual resources can be assigned. For example, a wealth management advisory desk that accepts 50 or more appointments for various time slots between 10:00 AM and 5:00 PM. The desk can reassign these appointments to the actual resources only two days before the appointment date. Or, a call center whose resources are assigned randomly in real time, but can schedule 50 appointments for various time slots in a day.

|Required Editions|
|-----------------|
|Salesforce Scheduler is available for an extra cost in Lightning Experience.|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions|

1.  [Set Up Salesforce Scheduler](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-setup-scheduler.md)  


    Set up Salesforce Scheduler for your org. Assign permissions and object access for your users. Update related lists and tab visibility. Configure Salesforce Scheduler settings for multi resource scheduling, concurrent scheduling, multiple time zone selection, and map and location services. If necessary, set up Asset Scheduling for Salesforce Scheduler.

2.  [Book Concurrent Appointments with Dummy Resource](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-create-appts-with-dummy-resources.md)  


    Use the concurrent scheduling feature of Salesforce Scheduler to easily schedule multiple service appointments in the same time slot. An event is created for each service appointment. Create concurrent appointments by using the dummy resource for the various time slots available for the day.

3.  [Modify Appointments to Reassign to Actual Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-reassign-appts-to-actual-resources.md)  


    Retrieve and show the service appointments scheduled against the dummy resource. Branch managers or administrators can reassign the retrieved appointments to the actual resources.


