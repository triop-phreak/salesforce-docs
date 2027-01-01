---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec8c457e40e0d969da93656b5baf1e0ca036c4b52dcd59a4aaa165eeba47e317
title: Use MobilePush with Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_use_mobilepush_with_automation_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_use_mobilepush_with_automation_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fb90f4988c848a26a7f80b153fb9cd5a213de889d51fa4f84c2ab9abe9f376d
description: You can create four different automations in Automation Studio for MobilePush. Use Automation Studio to schedule recurring messages, such as a monthly reminder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use MobilePush with Automation Studio

You can create four different automations in Automation Studio for MobilePush. Use Automation Studio to schedule recurring messages, such as a monthly reminder.

1. Import Mobile Contacts
2. Refresh Mobile Filtered List
3. Send Push
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note If the APNS certificate associated with your app is expired, you can't add messages for that app to activities until the certificate is updated. Update your certificate in the [iOS Provisioning Portal](https://idmsa.apple.com/IDMSWebAuth/login?appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&path=%2Faccount%2F&rv=1) and upload the updated certificate in MobilePush Administration. If your app is provisioned with iOS and Android, sends to Android devices through apps with expired APNS certificates aren’t affected.
4. Data Extract File

#### See Also

- [Subscriber Key in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_key.htm&language=en_US)

## Import Mobile Contacts

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note If you import contacts from a data extension, you must enable the subscriber key feature and use a sendable data extension.

1. Create the import definition in Contact Builder and map fields from source file to fields in MobilePush.
2. Create the automation in Automation Studio.
3. Drag your starting source onto the canvas and click to configure.
4. Drag the **Import Mobile Contacts** activity onto the canvas and click to configure.
5. Select the import definition you created in the first step.

## Refresh Mobile Filtered List

1. Create the filtered list of contacts in MobilePush.
2. Create the automation in Automation Studio.
3. Add Refresh Mobile Filtered List Activity to the first step.
4. Add Wait Activity to the second step. We recommend at least 5–15 minutes.
5. Add Send Push Activity to the third step.
6. Select the filtered list in the automation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note  Ensure that the Mobile Filtered List is set to **Auto-refresh before send** the list or the SMS message, but not both. Multiple processes trying to run on the same asset at the same time could create issues.

## Send Push

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Create an outbound message to use the automation send method.

1. Create the outbound message in MobilePush.
2. Select **Automation** as the send method.
3. Create the automation in Automation Studio.
4. Drag the **Send Push** activity into the automation.
5. Select the outbound message in the automation.

## Create a Data Extract File

1. Click **Create Activity**.
2. Select **Data Extract**.
3. Add a name, external key, and description for the activity.
4. Enter a file naming pattern so that the activity knows what to name the file it creates. Use when you have set up a workflow to drop a file whose auto-generated filename matches a pattern into the file location. Enter a static name or include placeholders for the date. Use the following personalization strings in your filename: `%%Year%% %%Month%% %%Day%% %%Hour%% %%Minute%% %%Second%%`
5. To determine the web analytics tools used to interpret the extracted file, select MobilePush extract type. The value you select determines the data you can include in the file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note Extract types must be provisioned for your account. Contact your account executive for more information.
6. To determine the date range for information to include in the extract file, select an extract range. Choose 1 day, 7 days, or 30 days.
7. Select a type of file encoding to use.
8. Configure the extract by choosing the fields that appear in the data extract file.
    
    1. Select a field name to include it in the data extract file.
    2. If the data extract you choose includes the columnDelimiter field, insert the character you wish to use as a delimiter within the data extract.
    3. Valid choices include the following characters:
        
        - ,
        - tab
        - |
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
        
        Note When setting a time zone for the output file, select **Use Local TZ in Query**. When this option isn’t selected, the output file defaults to Central Standard Time and doesn’t observe Daylight Savings Time.
    
    ![Add a filename for the extracted data and select Extract Type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/mc_as_data_extract_props_1.png)