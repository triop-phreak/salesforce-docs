---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4ba2d333c8b09fc59ae985f1438d2a310e91e1bbd841dc41ca738293affb754
title: Migrate Data Classification Policies in Secure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_migrate_data_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_migrate_data_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20618645a252bee94434be8334f15e45325a7020ab6aba9a17d523d43522eff
description: You can migrate Data Classification information between Salesforce orgs using the Own Secure Policy wizard.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Migrate Data Classification Policies in Secure

You can migrate Data Classification information between Salesforce orgs using the Own Secure Policy wizard.

This information can be imported or exported:

- Sensitivity Levels and Field Assignments
- Field Usage Assignments
- Compliance Categories and Field Assignments
- Platform Encryption Exclusions
- Risk Rating
- Scoring Policy Configurations

## Export Data Classification Policies

Data Classification policies can be exported as a .zip file. This allows users to import classification policies into other orgs.

1. In the Settings tab, Data Migration section, click Launch Own Secure Policy Wizard.
2. In the Own Secure Policy Wizard window, click Export.
3. Select the policy types to be exported and click Review to continue.
    
    A summary of the export is shown, including the number of fields exported and types of field classifications.
4. Click Export to start the process.
5. Once completed, close the window and check to make sure the .zip file was successfully downloaded.

The export file name must start with "PolicyMigrationExport" or the wizard won’t recognize it as a valid file. Manually changing the data in the export file invalidates the file and it can no longer be used for importing.

## Import Data Classification Policies

Data Classification policies can be imported into any org using a previously exported .zip file.

1. In the Settings tab, Data Migration section, click Launch Own Secure Policy Wizard.
2. In the Own Secure Policy Wizard window, click Import.
3. Select an exported .zip file.
    
    The export file name must start with "PolicyMigrationExport" or the wizard does not recognize it as a valid file. Manually changing the data of the export file invalidates the file and it can no longer be used for importing.
4. After the .zip file has been uploaded successfully, click Review to continue.
5. A summary of the import is shown, including the number of fields added, fields removed, and types of field classifications.
6. Click Import to start the process.
7. After completed, close the window and check the Settings page to make sure the classifications were imported correctly.