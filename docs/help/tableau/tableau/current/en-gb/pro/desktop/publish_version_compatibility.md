---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9475d07a31ce4ab7007a7515dd20ab280fed491b1271e5755322e62dc370d7c
title: Make Workbooks Compatible with Older Versions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ee036beee18dc4bbc6cc055ed1543989977bc0a8abb0bd5334253da1906f2be
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Make Workbooks Compatible with Older Versions

You can downgrade workbooks to share them with people using older versions of Tableau products.

**Important:** When you downgrade to an older version, any features or functionality that aren't available in that version are removed for compatibility. Additionally, any calculated fields created in the newer version that use functions unavailable in the older version will have to be manually corrected or removed upon downgrade.

## Export to an earlier version from Tableau Desktop

1. In Tableau Desktop select File > Export As Version and select the version that you want to downgrade to. (The earliest version you can export is Tableau Desktop 10.5.)

![Export As Version drop-down menu with available export versions shown](/tableau/current/en-gb/pro/desktop/en-gb/Img/export_as.png)

3. Save the workbook to your My Tableau Repository or a selected folder.

## Downgrade a workbook when publishing to Tableau Server

If you're using a newer version of Tableau Desktop with an older version of Tableau Server, you can downgrade to the older Tableau Server version when you choose Server > Publish Workbook. A warning message appears indicating that workbook will be downgraded when published:

![Publish Workbook to Tableau Server dialog with warning: "Server is running an older version than your copy of Tableau Desktop. The workbook will be downgraded and may lose some functionality. All datasources must be embedded in the workbook."](/tableau/current/en-gb/pro/desktop/en-gb/Img/downgrade_workbook.png)

If you later open the downgraded workbook in the newer version of Tableau Desktop, you'll see a message like the one shown below. You may then need to add back the features that were removed when the workbook was downgraded.

![Warning message: The workbook will be upgraded from version 10.3 to version 10.4 when it is saved. The upgraded file cannot be read by earlier versions of the application.](/tableau/current/en-gb/pro/desktop/en-gb/Img/downgrade_workbook_upgrade.png)

**Note:** Data sources are not downgraded during publishing.

## Download an older version from Tableau Cloud or Tableau Server

If you're using Tableau Cloud or Tableau Server, you can download a workbook to be opened in an older version of Tableau Desktop.

1. To identify which version of Tableau Desktop you're using, select Help > About Tableau from the top menu.
    
    ![Tableau Desktop Help menu with About Tableau selected](/tableau/current/en-gb/pro/desktop/en-gb/Img/Desktop_AboutTableau.png)
2. In Tableau Server or Tableau Cloud, open the view you'd like to download.
3. Click the **Download** button, and then click **Tableau Workbook**.
4. Select the version that you want to export to. (The earliest version you can download is Tableau Desktop 10.5.)

For more information, see [Download Views and Workbooks](https://help.tableau.com/current/pro/desktop/en-gb/export.htm).

## Additional compatibility resources

In the Tableau Deployment Guide, check out [Make Workbooks Compatible Between Versions](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_compatibility.htm) to learn more about how different versions of Tableau products interact.