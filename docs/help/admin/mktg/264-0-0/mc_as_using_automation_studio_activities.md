---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f25f17882a5f4348adc57b9bd81581f3f35d00bc6d573ee9f9b71b33cd56789f
title: Automation Studio Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_using_automation_studio_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_automation_studio_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e2c1e29d1dcb81f8c8b622c854f04d1da6819750de9f7991565f0413dc70e5a
description: Easily understand and use the Automation Studio Activities tab in the Marketing Cloud.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Automation Studio Activities

Easily understand and use the Automation Studio Activities tab in the Marketing Cloud.

In Automation Studio, activities perform specific actions like transferring or extracting data, or sending an email. Activities are the building blocks of an automation.

## Reusability

Activities are reusable. When you define an activity, you provide information that the activity uses each time it runs.

The Activities page shows all configured activities in one place, including activities used in multiple automations and activities that are not included in an automation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Enclose search terms in single quotation marks (') when the search term includes more than one word. For example, use the search term 'Commercial Seat Data' instead of the search term Commercial Seat Data for best results.

![Create and manage Automation Studio activities on this page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_activities_pg_1.png)

## Options

Each activity includes a set of options in its row. The options available depend on the activity type.

![Use the arrow in the Date Modified column to select activity options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_Activity_Options.png)

Create folders inline. Child folders include more options.

![Create a folder directly from the left tab on the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_Folder_Creation.png) ![Folders created on the page include additional inline options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_Folder_Options.png)

Clicking an activity name opens an expanded view that includes properties and other details about the activity. Use this option to edit the activity, too.

For example, clicking an SQL Query activity shows the query itself, the activity properties, and the target data extension.

![Edit and view activity details by clicking the activity name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_SQL_query_edit_view_1.png)

- **[Start an Automation Studio Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_start_an_automation_studio_activity.htm&release=264.0.0&type=5)**  
    Kick off an automation in Automation Studio using the Run Once option.
- **[Send Email Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_send_email_activity.htm&release=264.0.0&type=5)**  
    Choose and configure an email message to be sent on its own or as part of one or more automations. You can put it in sequence with other Automation Studio activities and schedule it for a particular date and time.
- **[Use Transactional Reconciliation in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_transactional_reconciliation_auto_studio.htm&release=264.0.0&type=5)**  
    Automation Studio supports Transactional Reconciliation for email activities that send time-sensitive messages, such as confirmations, alerts, and notifications. When enabled, Marketing Cloud Engagement monitors messages and assigns a final disposition (Sent or Not Sent) based on delivery signals during the expiration window.
- **[Retrieving and Segmenting Data with a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_query_activity.htm&release=264.0.0&type=5)**  
    Retrieve and unify data across data extensions and system data views with SQL query activities. For example, you can prepare a subscriber list, view open and send history, or review automation and journey health.
- **[Import or Copy Large Datasets](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_copy_or_import.htm&release=264.0.0&type=5)**  
    When transferring a large dataset from an external file or a data extension, use the Data Copy or Import activity to help prevent data loss, minimize downtime, and maintain business continuity. With the Data Copy or Import activity, you can also manage data transfers without using complex SQL queries.
- **[How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&release=264.0.0&type=5)**  
    In Automation Studio, you can unzip or decrypt a file found in the Enhanced FTP directory for Marketing Cloud Engagement. With the File Transfer Activity, you can securely transfer files from the Safehouse, a secure file transfer location, to a selected FTP location.
- **[Script Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_create_a_script_activity_1.htm&release=264.0.0&type=5)**  
    A server-side JavaScript® (SSJS) activity contains SSJS code that is executed when started, either on its own or as part of an automation in Automation Studio. You provide the SSJS code, a name, external key, and description to identify the activity within the application interface and for API calls.
- **[Filter Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_a_filter_activity.htm&release=264.0.0&type=5)**  
    Apply the logic of a data filter you select to create a group or data extension in Automation Studio. Filtering subscribers or contacts makes targeting specific subscribers or contacts based on their attributes and other conditions easier.
- **[Data Extract Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_a_data_extract_activity.htm&release=264.0.0&type=5)**  
    The Automation Studio data extract activity creates one or more zipped files for your use outside of Marketing Cloud Engagement. It can also convert an XML file into a comma-delimited, tab-delimited, or pipe-delimited file for import into your account.
- **[Verification Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_verification_activity.htm&release=264.0.0&type=5)**  
    Avoid unintended outcomes by verifying the data used in an Automation Studio automation.
- **[Mapping Contacts to Business Unit](https://help.salesforce.com/s/articleView?id=mktg.mc_as_contact_to_business_unit_mapping_activity.htm&release=264.0.0&type=5)**  
    Map existing Contacts to selected Business Units to maintain brand and geographical boundaries when you activate segments in Data 360.
- **[Automation Studio Activities Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio_activities_reference.htm&release=264.0.0&type=5)**  
    Learn more about the activities that are available in Automation Studio.
- **[Wait Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_wait_activity.htm&release=264.0.0&type=5)**  
    Wait activities in Automation Studio cause an automation to wait for a specific duration or until a specific time before performing the next step. You can include one or multiple wait activities in a single automation.
- **[Einstein in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_einstein_overview.htm&release=264.0.0&type=5)**  
    Reach contacts when they’re most likely to engage by using Einstein Send Time Optimization in a Send Email activity. Help your contacts avoid message fatigue by selecting the right message for each contact at the right time. Message recommendations are based on saturation levels using Einstein Engagement Frequency in a Send Email activity.