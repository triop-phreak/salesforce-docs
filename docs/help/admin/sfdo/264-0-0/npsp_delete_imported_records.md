---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa55b44bde98e5f71785f3c1cda4eb8d1acabf14941a63ba6cff509ec27e2046
title: Delete Imported Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_delete_imported_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_imported_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23bdb0a8510e7601669c792fa04889038b118a88003b156d4e3f33bf5fb9abe8
description: After you've successfully imported your records, you can optionally reduce data storage by deleting the intermediate data in the NPSP Data Import object. Deleting the intermediate data in the NPSP Data Import object does not delete your new Account, Contact, or Opportunity donation records.
products:
  - Nonprofit
release: "264"
---
# Delete Imported Records

After you've successfully imported your records, you can optionally reduce data storage by deleting the intermediate data in the NPSP Data Import object. Deleting the intermediate data in the NPSP Data Import object does not delete your new Account, Contact, or Opportunity donation records.

If you're entering batches of gifts using Gift Entry, we DO NOT recommend using the Delete All Data Import Records or Delete All Imported Records actions. Learn more in [Process a Collection of Gifts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_collection_gifts.htm&release=264.0.0&type=5 "Test processing your Gift Entry batch and then process the batch to add the gifts to NPSP.").

Make sure your data was imported successfully before you delete data in the NPSP Data Import object.

1. Click the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. In the All Items section, click **NPSP Data Imports**.
3. Select a view of your imports.
4. Click one of the following:
    
    - **Delete All Data Import Records** to delete all data in the NPSP Data Import object, regardless of its import success status.
    - **Delete Imported Data Import Records** to delete data in the NPSP Data Import object that was successfully imported.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note Depending on how Actions are organized in your page layout, you may need to click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png) in order to see the Delete options.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you see an Insufficient Privileges error when trying to delete, you Admin needs to:
    
    - Add your profile to the Enabled profiles for the `BDI_DataImportDeleteBTN` Visualforce page. Access the list of Enabled Profiles in Setup by searching for Visualforce Pages. Next to `BDI_DataImportDeleteBTN`, click **Security**.
    - Grant your profile Delete access for the NPSP Data Imports object.
5. You see a count of the records you're about to delete. If you're ready to delete them, click **Mass Delete**.
    
    ![The Mass Delete page, with the warning that informs you how many records you're about to delete.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/mass_delete.png)

Deleted records are sent to the Recycle Bin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you see this error message: `npsp:Too many DML rows: 10001`, it means you have more than 10,000 records to delete. If this is the case, use the Salesforce Data Loader to delete the records. Learn more in [Perform Mass Deletes](https://developer.salesforce.com/docs/atlas.en-us.dataloader.meta/dataloader/performing_mass_deletes.htm).