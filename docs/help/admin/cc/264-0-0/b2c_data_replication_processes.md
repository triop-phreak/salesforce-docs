---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14f0ab23e0d4e80a707026167419e73ef438c313d01eb7dc343fc7e30074be70
title: Data Replication Processes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_replication_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f988cd62e446a2f8a6b35035503287a07b0395089aad3308ff18c5805a76e2d1
description: Each data replication process copies data, metadata, and files or reverts the most recent data replication copy.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data Replication Processes in B2C Commerce

Each data replication process copies data, metadata, and files or reverts the most recent data replication copy.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

When you create a primary instance group (PIG), run a full global replication to each target instance before running any site replications to it.

Subsequent replication processes can include global data, site-level data, or a combination. To configure which data is included, select specific replication tasks. Review the tasks to understand the granularity at which different types of data are replicated. For example, replicate a single catalog. To replicate individual products, use granular replication. Partial data replication is useful in these cases.

- After preparing a new promotion, you roll out new promotion definitions, text, graphics, and coupons to the storefront.
- You update your storefront home page design with seasonal messages.
- Product prices change, so you implement new price books.

When you replicate data, the data you select replaces the corresponding data on the target instance. For example, your staging and development instances both include catalogs A, B, and C. On your staging instance, you update catalog B, delete catalog C, and add catalog D. Replicating catalogs from staging to development updates your development instance as follows:

- Catalog A is unaffected.
- Catalog B is updated.
- Catalog C is deleted.
- Catalog D is added.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Replication overwrites only the data you select on the target instance. Other data isn't affected. In the previous example, replicating data other than catalogs wouldn't affect catalogs A, B, and C, and wouldn't add catalog D.

Replicate data in an order that respects dependencies.

- If you modify a system object type, replicate global system object types before you replicate any objects of that type.
- Identify the dependencies between data replication groups. For example, if campaigns use source codes and coupons, replicate source codes and coupons before, or together with, campaigns. Replicating campaigns first in that situation can result in data corruption.

## What Data Replication Doesn’t Include

You can't replicate the following data with B2C Commerce data replication. Instead, create or import it in development and production instances.

- Active data
- Batch processes
- Catalog and content import feeds
- Custom error pages
- Customers and customer group assignments
- Files that are uploaded but not imported
- Gift certificates
- Inventory data
- Job schedules and history
- Organization profile
- Payment information
- Order information
- Sitemaps
- Source Code redemptions
- Users, roles, and permissions

## Data Replication Process Types

Data replication is a two-step process. First, B2C Commerce transfers data from staging to the target instance. Then it publishes the data on the target instance. Run both steps as a single replication process, or run them separately. Running them separately can help you identify the source of any failures that occur.

B2C Commerce supports four types of data replication processes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You run all replication processes on the staging instance, even Publishing and Undo, which affect only the target instance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d42743e170">Replication Type</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d42743e173">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Replication Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e170 ">Transfer</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e173 ">The selected data on the source instance is transferred to
              the target instance, but doesn't replace or affect the current data on the
              target. To update data on the target instance, run a replication process of
              type Publishing after the Transfer replication.</td>

          </tr>
          <tr class="">
            <td data-label="Replication Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e170 ">Transfer &amp; Publishing</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e173 ">The selected data on the source instance is replicated to
              the target instance and immediately replaces the existing data.</td>

          </tr>
          <tr class="">
            <td data-label="Replication Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e170 ">Publishing</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e173 ">
              <p>This process is available only after a successful Transfer
                process. Publishing replaces the existing data on the target instance with
                the previously transferred data. The replication tasks in the Publishing
                process must exactly match the tasks in the Transfer process. You can’t
                transfer data and then publish only some of it. If any of the transferred
                data no longer exists on the target, then the replication process fails.
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When you run a Publishing replication process, disable incremental indexing.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Replication Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e170 ">Undo</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d42743e173 ">
              <p>This process is available only after a successful Transfer
                &amp; Publishing or Publishing replication process. It reverts the target
                instance to the data that existed there before the last replication process.
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The undo action is no longer available for data replication
                    processes that run before a GA Release. For example, a process on 24.7
                    can't be undone on 24.8. This doesn't apply to GA Updates. For example,
                    24.8.1 to 24.8.2.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.")
- [Undo a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_undo_data_replication_process.htm&release=264.0.0&type=5 "When you undo a data replication, data on the target instance reverts to the values from before the most recent data replication process that included publishing. Only run an undo process after a data replication process of type Publishing or Transfer & Publishing.")
- [Reading Data Replication Logs in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_reading_data_replication_logs.htm&release=264.0.0&type=5 "B2C Commerce logs on the staging and target instances record the progress of data replication processes. To troubleshoot replication problems, examine the logs on the source instance first. If the logs don't show any failures, check the logs on the target instance.")