---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f5dd0d28930599a766fcd2bd3df712bf30d13392181d065f098967af14180a3
title: Restore and Confirm Metadata for Salesforce Using Visual Studio Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_restore_metadata_visual_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_restore_metadata_visual_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86928d5a6fed2459e23e38ede9afad6eb268ee5aaacaf210ec7fd6bdd72d0526
description: Use Visual Studio (VS) Code to restore metadata and recover changes in your Salesforce environment. Efficiently run a metadata compare job to identify added, changed, or removed metadata records. View and select changes, copy code, and deploy it back to your Salesforce org.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore and Confirm Metadata for Salesforce Using Visual Studio Code

Use Visual Studio (VS) Code to restore metadata and recover changes in your Salesforce environment. Efficiently run a metadata compare job to identify added, changed, or removed metadata records. View and select changes, copy code, and deploy it back to your Salesforce org.

## Restore Metadata using VS Code

1. Run a Metadata Compare job in the Own application.
    
    You are transferred to the Jobs tab.
2. Once the Smart Metadata Compare Report has been generated, you can view which metadata records have been added, changed, or removed, and select the appropriate column to view the change.
    
    The rows of code that have changed are highlighted.
3. Copy the code located in between the <field> </field>tags, and paste it under the folder you created in VS for the particular object.
4. Save the XML file.
5. Right click on your mouse, and from the drop-down list select SFDX: Deploy Source to Org.
    
    The job begins and the status is displayed at the bottom of the VS page.

## Confirm Metadata is Restored

1. Log in to Salesforce.
2. Navigate to the Object Manager.
3. Select the relevant object for the missing record.
4. On the left-hand menu, click Fields & Relationships.
5. Filter by entering the relevant record name in the Quick Find.
    
    If the metadata record has successfully been restored, you will see it here.