---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e99219446811587cd36b96b71deafe8adebc22168808b72174425e6b200b0056
title: Marketing Cloud Engagement for Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/mc_engagement_education.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.mc_engagement_education.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eb15784b6707fd12e8301f2d2e0d1a601073726ccbc9853091d5cd2745927f4
description: Use Marketing Cloud Engagement for Industries to its fullest potential and synchronize your Education Cloud CRM data with Marketing Cloud.
products:
  - Nonprofit
  - Education
  - Marketing Cloud Engagement
release: "264"
---
# Marketing Cloud Engagement for Education

Use Marketing Cloud Engagement for Industries to its fullest potential and synchronize your Education Cloud CRM data with Marketing Cloud.

We recommend that you complete these integration steps with your Marketing Cloud admin.

- **[Create a Synchronized Data Source for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.mc_engagement_education.htm&release=264.0.0&type=5)**  
    Create a synchronized data source to automatically add new and updated Education Cloud data to Marketing Cloud on a recurring basis. Synchronizing your data ensures that you always have the most up-to-date information available for your marketing efforts.
- **[Populate Education Cloud Data Extensions With Automation Studio](https://help.salesforce.com/s/articleView?id=sfdo.mc_engagement_education.htm&release=264.0.0&type=5)**  
    Create automations to refresh your data extensions when your data source receives new data from Salesforce.
- **[Set Up Emails with Marketing Cloud Engagement for Education](https://help.salesforce.com/s/articleView?id=sfdo.mc_engagement_education.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement for Education provides email templates to help you efficiently set up your institution's email campaigns.

## Create a Synchronized Data Source for Education Cloud

Create a synchronized data source to automatically add new and updated Education Cloud data to Marketing Cloud on a recurring basis. Synchronizing your data ensures that you always have the most up-to-date information available for your marketing efforts.

Create synchronized data sources for these objects: Account, Contact, Individual Application, Lead, Service Appointment, and User. Salesforce uses the fields on these objects in preconfigured email templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)

Note You can't change relationships between synchronized objects after the initial synchronization.

1. Log into Marketing Cloud.
2. Under Audience Builder, click **Contact Builder**.
3. Click **Data Sources**.
4. Click **Synchronized**.
5. Click the available data source tile.
6. Click **Set Up Object**.
7. Click **Synchronize** on the Account tile.
8. Select these fields:
    
    - FirstName
    - PersonEmail
    - Phone
    - LastName
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)
    
    Note Required fields such as Id or RecordTypeId are selected by default.
9. Click **Next**.
10. Select how to filter the synchronized data while considering your Marketing Cloud utilization limits. For information about those limits or increasing them, contact your account executive. Alternatively, [manage your subscriptions](https://www.salesforce.com/campaign/your-account/).
11. Select how often to synchronize data. We recommend every 15 minutes.
12. Save your changes.
13. If prompted, click **OK** to confirm the synchronization process.
14. Repeat steps 6–13 for these objects and fields:
    - Contact: FirstName, LastName, Phone
    - Individual Application: ApplicationCategory, ApplicationType, AppliedDate, Category, Status
    - Lead: FirstName, LastName, LeadSource, Name, Phone
    - Service Appointment: AppointmentType, ApptBookingInfoUrl, Description, Duration, SchedEndTime, SchedStartTime, Status, StatusCategory, Subject
    - User: CompanyName, Department, FirstName, LastName, Phone, SenderEmail, SenderName

The synchronization sometimes takes several minutes depending on the number of records. After it completes, a tile shows a row count and a Synchronized status for each of the selected objects. Here's an example for the Contact object.

![Successfully synchronized Contact entity displaying a row count of 188](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/resources-product/images/sync-contact-entity.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)

Note The data synchronization is one way from Salesforce to Marketing Cloud. So Marketing Cloud doesn't send any subsequent data changes to Education Cloud.

## Populate Education Cloud Data Extensions With Automation Studio

Create automations to refresh your data extensions when your data source receives new data from Salesforce.

1. Log into Marketing Cloud.
2. Under Journey Builder, click **Automation Studio**, and then select **New Automation**.
3. Drag **Schedule** to the Start with a Starting Source dotted circle, and then click **Configure**.
4. Enter a start date and time for the automation, and then select your time zone.
5. If needed, select a frequency, and then configure the cadence. Schedule this process to run daily or weekly, depending on how often you send emails, so that you have the most recent data.
6. Click **Done**.
7. Drag **SQL Query** onto the canvas, click **Choose**, and then select **EducationCloudAccount**.
8. Enter this query: `select PersonEmail as PersonEmail, Phone as Phone, FirstName as FirstName, LastName as LastName from Account_Salesforce`.
9. Click **Done**.
10. Repeat steps 7–9 to add these activities:
    - **EducationCloudContact**: `select Email as Email, Phone as Phone, FirstName as FirstName, LastName as LastName from Contact_Salesforce`
    - **EducationCloudIndividualApplication**: `select Id as Id, AccountId as AccountId, ContactId as ContactId, ApplicationCategory as ApplicationCategory, ApplicationType as ApplicationType, Category as Category, Status as Status, AppliedDate as AppliedDate from IndividualApplication_Salesforce`
    - **EducationCloudLead**: `select Email as Email, Phone as Phone, FirstName as FirstName, LastName as LastName from Lead_Salesforce`
    - **EducationCloudServiceAppointment**: `select Id as Id, AccountId as AccountId, ContactId as ContactId, ApptBookingInfoUrl as ApptBookingInfoUrl, AppointmentType as AppointmentType, Subject as Subject, Description as Description, SchedStartTime as SchedStartTime from ServiceAppointment_Salesforce`
    - **EducationCloudUser**: `select Email as Email, SenderEmail as SenderEmail, Phone as Phone, SenderName as SenderName, FirstName as FirstName, LastName as LastName, Department as Department, CompanyName as CompanyName from User_Salesforce`
11. Save your changes.
12. To test the automation, click **Run Once**.

## Set Up Emails with Marketing Cloud Engagement for Education

Marketing Cloud Engagement for Education provides email templates to help you efficiently set up your institution's email campaigns.

Marketing Cloud Engagement for Education provides these email templates.

- Recruitment & Admissions - Application Deadline: Send automated emails to remind learners of upcoming application deadlines.
- Student Success - Appointment Confirmation: Send automated emails to confirm appointment details to learners after they schedule a meeting with your staff.
- Alumni Engagement - Recent Graduate Portal Invitation: Send an email to invite recent graduates to join the alumni portal and to inform them of available resources, such as career services and groups.
- Alumni Engagement - Institution Outreach Campaign: Send an email to alumni with information about your institution's mission, goals, and progress updates for capital campaign initiatives.

### Create Emails Using Education Cloud Email Templates

Use preconfigured email templates or customize them to fit your needs.

1. Log into Marketing Cloud.
2. Under Content Builder, click **Content Builder**.
3. Click **Create**, and then select **Email Message**.
4. Select the **Template** creation option, and then click **Saved**.
5. Select the template to use, and then click **Select**.
6. Enter the email properties, and then click **Next**.
7. Enter a subject and, if needed, a preheader to display text after the subject line in an email client. A preheader isn’t required, but effective preheader text can increase the number of recipients who open your email.
8. If needed, edit the default text and personalize the email, and then click **Next**.
9. If needed, preview the email and perform a test send.
10. Save your changes.

### Send Education Cloud Emails

After your emails are ready, choose when and who to send them to.

1. Log into Marketing Cloud.
2. Under Email Studio, click **Email**.
3. Select the email that you created, and then click **Send**.
4. If needed, enter email properties, and then click **Next**.
5. Click **Data Extensions**, and then drag the object representing your subscribers to the Targeted section.
6. In the Select Publication List window, if needed, select specific subscribers instead of all of them, and then click **Select**.
7. Click **Next**, configure the timing for sending the email, and then click **Next**.
8. Verify all the details of your email delivery. To make changes, click **Back**. When you’re happy with the setup, select **This information is correct and this email is ready to send.** and then click **Schedule**.

SEE ALSO