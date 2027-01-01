---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 116beeda49ec3b9393185fed6366b0d022b34e9490a8f380342cf515bfa607af
title: Deploy Sample Data for Contact Center Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_console_deploy_sample_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_console_deploy_sample_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 009c39fc8ba9cd6a1c90008c6e5159e3d1d4e025bdfe8e9ad808a2f3c9e49361
description: Deploy sample data to test the features of Contact Center Console in your org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Sample Data for Contact Center Console

Deploy sample data to test the features of Contact Center Console in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note You must run the scripts in the sequence shown, and allow one script to complete before you execute other scripts. You must also run the scripts only once in an org.

1. Download [ConsoleSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ConsoleSampleData.cls) file.
2. Create new Apex Classes.
    1. Go to Setup.
    2. In the Quick Find box, search for Apex Classes, then click **Apex Classes**.
    3. Click **New**.
    4. Copy the code from the CLS file on your system and paste it in the Apex Class window.
    5. Click **Save**.
    6. Enter the filename of the CLS file as the name of the new Apex Class.
3. Download [ConsoleSampleDataCreation.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ConsoleSampleDataCreation.cls), then repeat Step 2 for the newly downloaded file.
4. Open an anonymous window in developer console.
    1. Click **Setup**, then click **Developer Console**.
    2. In the Developer Console, click **Debug**, then click **Open Execute Anonymous Window**.
5. Paste the code snippet in the anonymous window: `ConsoleSampleDataCreation.createRecords();`
6. Click **Execute**.
7. Delete classes from the org.
    1. Go to Setup.
    2. In the Quick Find box, search for Apex Classes, then click **Apex Classes**.
    3. Delete the classes you created from the Apex Classes list.
        
        You must delete the classes in reverse order of creation.