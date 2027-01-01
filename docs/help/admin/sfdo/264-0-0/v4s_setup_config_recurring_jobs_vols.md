---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406cf63cd28df43a6a87de88d17d7f8c4b64d41860ae27efcce0df153e568943
title: Configure Scheduling of Recurring Jobs and Volunteers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_config_recurring_jobs_vols.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_recurring_jobs_vols.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f50ab949e898a612bc937645035d321243f3ff85c1d4ceab93eea24e1aa0963
description: Automatic scheduling of Jobs and volunteers into the future saves a ton of repetitive data entry.
products:
  - Nonprofit
release: "264"
---
# Configure Scheduling of Recurring Jobs and Volunteers

Automatic scheduling of Jobs and volunteers into the future saves a ton of repetitive data entry.

Say you have 10 volunteer slots for meal delivery every day, from 9 a.m. to 3 p.m., in two 3-hour Shifts. You have a set of volunteers who reliably fill those Shifts. Set up the Volunteers for Salesforce batch job to run periodically and automatically create recurring Shifts and assign recurring volunteers to them.

- **[Set Up Automatic Creation of Recurring Shifts and Volunteers](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_recurring_jobs_vols.htm&release=264.0.0&type=5)**  
    Use batch jobs to automatically create records for you, including those that track shifts and volunteers.
- **[Control How Far in the Future to Schedule Shifts](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_recurring_jobs_vols.htm&release=264.0.0&type=5)**  
    Out-of-the-box, the Volunteers for Salesforce batch job schedules recurring Jobs—and assigns recurring volunteers to them—four months into the future. Adjust this timeframe as needed.
- **[Manually Run Batch Processing of Recurring Jobs and Volunteers](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_recurring_jobs_vols.htm&release=264.0.0&type=5)**  
    The scheduled recurrence batch job runs automatically after you've scheduled it. If you want scheduled recurrences processed at other times, between scheduled runs, you can start the process manually.

## Set Up Automatic Creation of Recurring Shifts and Volunteers

Use batch jobs to automatically create records for you, including those that track shifts and volunteers.

V4S comes with a batch job that you can run on a set schedule. For example, set up the batch job to run once a week and automatically create Shift records for any active Job Recurrence Schedules, and assign any recurring volunteers to those shifts. Each time the batch runs, it generates new records for a few months out (or for whatever time period you've specified in the Recurring Job Future Months custom setting) and updates existing records to reflect changes in event scheduling or volunteer availability.

1. From Setup, enter Apex in the Quick Find box, then select **Apex Classes**.
2. Click **Schedule Apex**.
3. Give the job a name, such as Schedule Recurrences.
4. For Apex Class, search for and select **VOL\_BATCH\_Recurrence**.
    
    ![Search for the VOL\_BATCH\_Recurrence Apex class](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/apex_class_batch_setup.png)
5. Specify the job frequency, such as Sundays at 1 a.m.
6. Set an end date well into the future.
7. **Save** your changes.

Now the batch job runs automatically on this schedule, creating recurring shifts and volunteers for active Job Recurrence Schedules.

## Control How Far in the Future to Schedule Shifts

Out-of-the-box, the Volunteers for Salesforce batch job schedules recurring Jobs—and assigns recurring volunteers to them—four months into the future. Adjust this timeframe as needed.

Keep in mind that the more months you schedule out, the more data needs to be crunched when the scheduling batch job runs. Salesforce sets limits on how much processing power your batch jobs can consume, so keep it to a reasonable number.

For limits information, see [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm) in the Salesforce Developer Documentation.

1. From Setup, enter Custom Settings in the Quick Find box, then select **Custom Settings**.
2. Next to Volunteers Settings, click **Manage**.
3. Click **Edit**. If there are no Custom Settings values configured, click **New**.
4. Update the value of the Recurring Job Future Months field to the desired number of months.
5. **Save** your changes.

Now, every time the batch job runs (according to the frequency you specified when creating the batch job), it processes data for your chosen time period.

## Manually Run Batch Processing of Recurring Jobs and Volunteers

The scheduled recurrence batch job runs automatically after you've scheduled it. If you want scheduled recurrences processed at other times, between scheduled runs, you can start the process manually.

1. Click the App Launcher ( ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/resources-product/images/app_launcher_grey.png) ).
2. Find and then click **Process Recurrence Schedules**.
3. Click **Run Batch**.
    
    The page confirms when processing is finished.
    
    ![Confirmation of completed batch processing of recurrence schedules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/batch_process_manual_confirmation.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note You may see this error after you run the batch: `Insert failed. First exception on row 0; first error: FIELD_CUSTOM_VALIDATION_EXCEPTION, Please enter a valid URL: [External_Signup_Url__c],`. This error occurs if your External Signup Url fields on the Volunteer Job object don't start with http, https, or mailto. To resolve this issue, fix the problematic External Signup Url values and then run the batch. Alternatively, you can temporarily deactivate the ValidateExternalSignupUrl validation rule on the Volunteer Job object and run the batch, but be sure to activate the validation rule once you're finished.