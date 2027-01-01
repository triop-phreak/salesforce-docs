---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 549ecbfbd7a4555c6a8782967a011df35a668990915527f6f9e1324ce3d6e993
title: Finalize NPSP Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_process_finalize_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_finalize_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10055b41417cc264a70031c3c7612723cc85ab0b51a5985de40c65907a38d57f
description: Use Dry Run to verify the records you want to import, process the import, troubleshoot common import errors, and delete import records after you're done with them.
products:
  - Nonprofit
release: "264"
---
# Finalize NPSP Import

Use Dry Run to verify the records you want to import, process the import, troubleshoot common import errors, and delete import records after you're done with them.

- **[Verify Your Upload with Dry Run](https://help.salesforce.com/s/articleView?id=sfdo.npsp_verify_with_dry_run.htm&release=264.0.0&type=5)**  
    Once you import records into NPSP, you can't hit the undo button. And that can be problematic if you accidentally import records that you had previously imported, resulting in duplicate records in your org. It can also be problematic if the wrong record is matched and you've updated it with data from a different record. Doing a dry run allows you to see if there are any potential matches before you import.
- **[Process Your Import](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_import.htm&release=264.0.0&type=5)**  
    Use NPSP Data Importer to send your data in the NPSP Data Import staging object to target objects such as Account, Contact, and Opportunity.
- **[Delete Imported Records](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_imported_records.htm&release=264.0.0&type=5)**  
    After you've successfully imported your records, you can optionally reduce data storage by deleting the intermediate data in the NPSP Data Import object. Deleting the intermediate data in the NPSP Data Import object does not delete your new Account, Contact, or Opportunity donation records.
- **[Troubleshoot NPSP Data Importer Errors](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5)**  
    Learn how to find and fix NPSP Data Import errors.