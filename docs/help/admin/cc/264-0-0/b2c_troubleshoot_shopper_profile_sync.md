---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd5dd6d00761a2afdc43e07e4046c54cffec58943d388f9b30b49ce1fa22768
title: Troubleshoot Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_troubleshoot_shopper_profile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_shopper_profile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034c231374f54b01cc776b5d60422b197197c140012f43cc5a2c8d7e17726335
description: Use these troubleshooting steps to diagnose and resolve issues with B2C Commerce Shopper Profile Sync.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Troubleshoot Shopper Profile Sync

Use these troubleshooting steps to diagnose and resolve issues with B2C Commerce Shopper Profile Sync.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Monitor Sync Job Executions

To review recent B2C Commerce sync activity, search for the sync job by ID `sfcc-sync-unified-shopper-profiles` on the job history page. View start and end times and the number of processed records. For more information, see [View Job History](https://help.salesforce.com/s/articleView?id=cc.b2c_view_job_history.htm&type=5&language=en_US).

## Find Shopper Profile Sync Logs in Log Center

To capture log entries for B2C Commerce, add a log rule for each role that you want to monitor. In Log Center, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then go to **Config** | **Log Level**, and click the plus icon to add a rule. For more information, see [Access Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_start_log_center.htm&type=5&language=en_US).

![Log Center configuration showing log rule for Shopper Profile Sync](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_profile_sync_log_rule.png)

Turn on these log categories based on the role that you're investigating.

 
| Role | Log Category |
| --- | --- |
| Publisher | com.demandware.beehive.core.unifiedprofile |
| Subscriber | com.demandware.component.transaction.anccrm.integration |

## Error Log Phrases

Search Log Center at the **Error** level for these phrases to identify B2C Commerce sync failures.

**Sync Job**

- Exception in beforeStep for profile sync job
- Error processing chunk
- Failed to process
- Error in publish stream

**Publisher**

- Error in publish stream
- Error during publishing - Unauthenticated
- Internal Eventbus Error - Unavailable
- Eventbus Error
- Failed to serialize custom field values for customer

**Subscriber**

- Failed to enable sync preference for core org, will retry
- Failed to disable sync preference for core org, will retry
- Failed to process Contact CDC event for contactId
- Failed to process Account CDC event
- No recordIds in CDC event for transactionKey
- Failed to get changed fields from event record
- Error during subscription
- Internal Eventbus Error
- Eventbus Error

## Field Synchronization Delay

If you add a field to a Person Account, wait up to 5 minutes before it appears in the dropdown menu on the Attribute Mappings page in B2C Commerce.

#### See Also

- [Configure Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_shopper_profile_sync.htm&release=264.0.0&type=5 "Use Shopper Profile Sync to synchronize registered shoppers between B2C Commerce and your Salesforce org as person accounts.")
- [Attribute Mappings for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_attribute_mappings_for_shopper_profile_sync.htm&release=264.0.0&type=5 "Attribute mappings define which shopper attributes sync between B2C Commerce and your Salesforce org.")