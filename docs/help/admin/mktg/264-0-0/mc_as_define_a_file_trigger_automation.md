---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b744c1e7632df6a29a625a70beea3537de7f751e095857d18309f818f8641bf
title: Configure a Trigger Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_define_a_file_trigger_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_define_a_file_trigger_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2f8001763f86fe120205d665ab703ab50982c88c8c282076b96ac98d599cfeb
description: Set up an automation that starts when a file is placed in an external location, such as Amazon S3, Google Cloud Storage, Microsoft Azure, or your own SFTP location.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Trigger Automation

Set up an automation that starts when a file is placed in an external location, such as Amazon S3, Google Cloud Storage, Microsoft Azure, or your own SFTP location.

When you build a trigger automation, enter a file name pattern and choose a file location. Create a trigger API that monitors the external file location. Marketing Cloud Engagement listens for the trigger API and runs the automation when a file that matches the pattern is placed in that location.

![Steps to configure trigger automation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_trigger_automations.png)

1. Click **New Automation**.
2. Select **Trigger**.
3. Click **Configure**.
4. Create a file name pattern.
    1. Select an operator, and provide text for the file name pattern.
    2. You can include the file extension, but it isn’t required unless you use the Equals operator or the Ends With operator.
5. Enter a sample file name, including its file extension, that you expect to trigger the automation. Unlike a file name pattern, the sample file name requires the file extension.
    
    If the file name pattern doesn’t match the sample file name, a warning appears when you try to save the automation.
6. If you want Automation Studio to ignore new requests that occur when an automation is running, disable queuing.
7. Click **Done**.
8. Drag an activity onto the canvas.
9. To view all activities of the selected type, click **Choose**.
    
    - Search by keyword, name, or external key.
    - Sort by columns.
    - To see a summary, click an activity.
10. Select an activity or create one.
11. Add and configure more activities as needed.
    
    Activities in the same step can’t share a destination or target data extension.
12. Save and activate the automation.
13. To receive notifications about automation success or failure, on the Activity tab, select **Notification Settings** and enter an email address.
14. At the external file location, configure an application to listen for file upload events and fire a trigger API request with the file’s details.
    
    When a trigger API request matches an automation’s criteria, the automation starts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Marketing Cloud can’t operate with folders containing more than 10,000 files. Set up a file retention policy to keep the number of files below this limit.

You can check the status of the trigger API request using the check trigger status API.

If you later edit the automation or the activities in it, any active runs are stopped. Future runs of the automation are paused until all activities are defined and saved.

#### See Also

- [Create Trigger API Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_automation_studio_automations?meta=Start%2Ban%2Bautomation%2Busing%2Btrigger%2Bstart%2Bsource)
- [Check Trigger API Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_automation_studio_automations?meta=Check%2Bthe%2Bstatus%2Bof%2BTrigger%2BAPI)
- [Set Up an Amazon Simple Storage Service File Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_amazon_s3_location.htm&type=5&language=en_US)
- [Set Up a Google Cloud Storage File Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_google_cloud_location.htm&type=5&language=en_US)
- [Set Up a Microsoft Azure Blob Storage File Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_microsoft_azure_location.htm&type=5&language=en_US)