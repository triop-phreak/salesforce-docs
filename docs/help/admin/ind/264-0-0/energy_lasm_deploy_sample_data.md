---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9316b4e74595fd15adb7b4965c9af50df2426a10156c46e6606da0820958cb28
title: Deploy Sample Data for Large Account Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_lasm_deploy_sample_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_sample_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1022efd9c8e8b1124e1c3d05495886371b489a45351c9d9ff4fdaa537e252b2
description: Deploy sample data to test the features of Large Account Sales Management in your org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Sample Data for Large Account Sales Management

Deploy sample data to test the features of Large Account Sales Management in your org.

Before you begin, you must create at least two Sales Agent users and one Team Lead user in your org. See [Configure Permissions for Large Account Sales Management Users](https://help.salesforce.com/s/articleView?id=ind.energy_t_large_account_sales_management_personas_andrequired_permission_sets_297975.htm&release=264.0.0&type=5 "Sales Agents and Team Leads are two common Large Account Sales Management users. Learn more about the recommended permissions for these users.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note You must run the scripts in the sequence shown, and allow one script to complete before you execute other scripts. You must also run the scripts only once in an org.

1. Download [LASMSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/LASMSampleData.cls) file.
2. Create new Apex Classes.
    1. Go to Setup.
    2. In the Quick Find box, search for Apex Classes, then click **Apex Classes**.
    3. Click **New**.
    4. Copy the code from the CLS file on your system and paste it in the Apex Class window.
    5. Click **Save**.
    6. Enter the filename of the CLS file as the name of the new Apex Class.
3. Deactivate the Standard Account Duplicate rule.
    1. From Setup, in the Quick Find box, enter **Duplicate Rules** and select it.
    2. Click Standard Account Duplicate Rule.
    3. Click **Deactivate**.
4. Download [ConsoleSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ConsoleSampleData.cls), [ConsoleSampleDataCreation.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ConsoleSampleDataCreation.cls), and [LASMSampleDataScript.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/LASMSampleDataScript.cls). Then repeat Step 2 for the newly downloaded files.
5. Open an anonymous window in developer console.
    1. Click **Setup**, then click **Developer Console**.
    2. In the Developer Console, click **Debug**, then click **Open Execute Anonymous Window**.
6. If the sample data for Contact Center Console already exists in the same org, paste the code snippet in the anonymous window: `LASMSampleDataScript.setupLASMData();`
    
    If the the sample data for Contact Center Console does not exist in the org, paste the code snippet in the anonymous window: `LASMSampleDataScript.setupConsoleAndLASMData();`
7. Click **Execute**.
8. Activate the Standard Account Duplicate rule.
    1. From Setup, in the Quick Find box, enter **Duplicate Rules** and select it.
    2. Click Standard Account Duplicate Rule.
    3. Click **Activate**.
9. Delete classes from the org.
    1. Go to Setup.
    2. In the Quick Find box, search for Apex Classes, then click **Apex Classes**.
    3. Delete the classes you created from the Apex Classes list.
        
        You must delete the classes in reverse order of creation.