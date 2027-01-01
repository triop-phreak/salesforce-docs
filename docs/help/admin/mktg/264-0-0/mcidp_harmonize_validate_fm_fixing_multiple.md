---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a00afb09621b871b96f6bb3d6bc37f8ba7c471354744dd471f3c53eea23f6003
title: MDP Fix Multiple Files Using Import and Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_validate_fm_fixing_multiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_validate_fm_fixing_multiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fc1ba0647989a23ac25a7921679bfbac928a5b2b637f58e3df834433c86d21f
description: Use import and export to fix multiple files when exceptions occur. There are two types of export options; export and download a file, or use schedule export to export the report at a set time and send to specific recipients.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Fix Multiple Files Using Import and Export

Use import and export to fix multiple files when exceptions occur. There are two types of export options; export and download a file, or use schedule export to export the report at a set time and send to specific recipients.

1. From the **Harmonize** tab, select **Harmonization Center**, and then **Fix & Maintain**.
2. Select the entities to export.
3. To create a downloadable report with each entity in a separate sheet, click **Export** from the top toolbar.
4. Edit the files using a local editor and then import the files back into **Fix & Maintain**. Or
5. Create a scheduled export with a defined schedule and recipients. Click **Create Scheduled Export** and then:
    1. Enter the report name.
    2. Enter a description for the report.
    3. Enter the recipients’ email addresses.
    4. Define the frequency. For example, daily at 9:00 AM.
    5. Click **Save**.