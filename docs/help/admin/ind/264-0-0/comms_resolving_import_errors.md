---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c4ce65335e4c10c1df913bf7c4bc7112bacf6af75646ea55bebc59ebff4b99d
title: Resolving Import Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_resolving_import_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_resolving_import_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37afba5e4166a567252954770bc90d35ec23910f7aa9b6cbaf7d961ee57ebb40
description: "The Install Default Vlocity Objects and Layouts job installs or restores the default Vlocity objects and layout for object classes. When running the Install Default Objects and Layouts EPC job, if you encounter the error Import Error: No Configuration Found: Object Class Migration and you are using an org that uses deployed code, perform these steps."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Resolving Import Errors

The Install Default Vlocity Objects and Layouts job installs or restores the default Vlocity objects and layout for object classes. When running the Install Default Objects and Layouts EPC job, if you encounter the error `Import Error: No Configuration Found: Object Class Migration and you are using an org that uses deployed code`, perform these steps.

1. Go to the Developer Console.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
    
    The **Enter Apex Code** window opens.
3. Paste the following Apex statement into the **Enter Apex Code** window:
    
    `CorePostInstallClass.runDev2ProdInserts();`
4. Select the statement.
5. Click **Execute Highlighted**.
6. Exit the Developer Console.
7. Run the "EPC Create Default Objects and Layouts" or "Install Default Objects and Layouts" job again.