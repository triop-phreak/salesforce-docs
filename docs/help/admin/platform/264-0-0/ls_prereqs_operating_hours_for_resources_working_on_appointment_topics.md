---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76b59903189009f00b453eeaa9608a34c52e14e3de278a104f0f55ee8ba2621d
title: Prerequisites for Setting Operating Hours for Resources Working on Appointment Topics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_prereqs_operating_hours_for_resources_working_on_appointment_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_operating_hours_for_resources_working_on_appointment_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03e071db5d89c4f4c487d0925eccc027ecb9f83db7367bcc6b6008812e3a99ba
description: To enable the Operating Hours for Service Territory Members to Work on Appointment Topics preference, your organization must meet certain prerequisites.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Prerequisites for Setting Operating Hours for Resources Working on Appointment Topics

To enable the Operating Hours for Service Territory Members to Work on Appointment Topics preference, your organization must meet certain prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

This feature uses the new Appointment Topic Time Slot junction object that’s now to be used in all development. Salesforce Scheduler flows also use this junction object.

These prerequisites apply only to existing orgs. All new orgs have this feature enabled by default.

- Migrate existing data using the developer console. Here’s an example Apex code that migrates the work type groups and the time slot associations.
    
    ```java
    
    public class AppointmentTopicTimeSlotDataLoader {
        public static void retrieveAndInsertRecords(){  
            List<AppointmentTopicTimeSlot> appointmentTopicTimeSlotList = new List<AppointmentTopicTimeSlot>();
            List<TimeSlot> timeSlots = [SELECT Id, WorkTypeGroupId FROM TimeSlot WHERE WorkTypeGroupId!=null];
            system.debug('Total No. of TimeSlot Records having WorkTypeGroup: '+ timeSlots.size());
            for(TimeSlot TS : timeSlots){
                AppointmentTopicTimeSlot ATTS = new AppointmentTopicTimeSlot(TimeSlotId = TS.Id,
                                                                             WorkTypeGroupId = TS.WorkTypeGroupId);
                appointmentTopicTimeSlotList.add(ATTS);
            }
            insertRecords(appointmentTopicTimeSlotList);
        }
        
        private static void insertRecords(List<AppointmentTopicTimeSlot> appointmentTopicTimeSlotList){
            Database.SaveResult[] saveResults = Database.insert(appointmentTopicTimeSlotList, false);
            Integer attsInserted = 0;
            for (Database.SaveResult sr : saveResults) {
                if (sr.isSuccess()) {
                    attsInserted = attsInserted+1;
                    system.debug('Record successfully inserted. AppointmentTopicTimeSlot ID: ' + sr.getId());
                }
                else {               
                    for(Database.Error err : sr.getErrors()) {
                        System.debug('The following error has occurred.');                    
                        System.debug(err.getStatusCode() + ': ' + err.getMessage());
                        System.debug('AppointmentTopicTimeSlot fields that affected this error: ' + err.getFields());
                    }
                }
            }
            system.debug('Total No. of AppointmentTopicTimeSlot records successfully inserted: '+ attsInserted);
        }
    }
    ```
- Delete all time slots with work type groups.
- Back up all customizations including triggers or validations.
- At a minimum, you must provide the read permission to the new Appointment Topic Time Slot object for users scheduling appointments. Users with communities licenses will also need at least the read permission.
- Give users edit access to the Anonymous Booking field on the Service Appointment object.
    1. From Setup, open **Object Manager**.
    2. In the Quick Find box, enter Service Appointment, and then select **Service Appointment**.
    3. Click **Fields & Relationships**, and select **Anonymous Booking**.
    4. Click **Set Field-Level Security**.
    5. Select **Visible** for all user profiles that schedule appointments.
    6. Save your changes.