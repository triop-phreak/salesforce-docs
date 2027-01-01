---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add97ee5706e9a6577bb048cef723ba6288019abfbac57c65339bcf8cdba31ed
title: Create a Tracked Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_create_tracked_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_create_tracked_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd4a841e10caae7003eccd28abd853e9a8afea7862e0e1c5d41ee8d844c2f125
description: To download data for an object during a sync, create a tracked object.
products:
  - Consumer Goods
release: "264"
---
# Create a Tracked Object

To download data for an object during a sync, create a tracked object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click the **Sync Configurator** tab.
3. From the parent configuration, click **Tracked Objects** > **Add Tracked Object**.
    
    The Add Tracked Object button is available only for the parent configuration.
4. From the Object list, select the object that you want to create a tracked object for, and then click **Create**.
5. In the Replace $user Macro with field, select a user.
    
    If a user macro is used, the user ID is replaced in the query of the tracked object. But the query is executed in the context of the logged in user. So the query considers the sharing settings, field level security, and object level security of the user that’s logged in.
    
    The Replace $user Macro field helps you to view the total distributed data for a user and evaluate the results of queries in the context of the user. You can get the quantitative and qualitative information of the data synced to a mobile device by a field rep. By default, the currently logged in user is shown.
6. In the Details section, provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3927e133">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3927e136">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">Where</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">A valid SOQL statement. This Where clause is concatenated to the SOQL query that the
                  Tracked Object executes to sync. The SOQL query for the Tracked Object must contain only
                  one Named Query, but the Named Query can have additional filter conditions. If the SOQL
                  query executed for a tracked object has multiple named queries, you can’t save the tracked
                  object. A distribution-relevant flag, which determines if the Orders and Visits are
                  distributed, is available for Orders and Visits Tracked Objects, and can be used in a
                  Where clause. The flag is written by a batch process.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">First Sync of Day</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">If this option is selected, when First Sync Of Day is triggered, all records for
                  this Tracked Object is updated for mobile database. Records that aren’t valid for a user
                  are removed from their device, and records that are relevant for a user but aren’t on the
                  device are downloaded from Salesforce.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">Use Salesforce Rest API to download tracked object </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">
                  <p>Configures the way records are downloaded for a specific tracked object for all
                    mobile devices. If this option is selected, data for tracked object is downloaded using
                    the standard Salesforce REST API. If this option isn’t selected, data for tracked object
                    is downloaded using custom apex sync endpoints. Apex sync endpoints are optimized to
                    support higher data volume with lesser API calls in comparison to executing the same sync
                    actions using the standard Salesforce REST API. However, Apex is subject to strict
                    governor limits.</p>
                  <p>When a tracked object record download using apex endpoint fails due to
                    governor limits, then the download is automatically done using the standard Salesforce
                    REST API, even when this field isn’t selected. This fallback mechanism processes a sync
                    request with relaxed limits but with increased API calls. Here are a few scenarios in
                    which tracked object download fails.</p>
                  <ul>
                    <li>Concurrent errors occurred. For example, ConcurrentPerOrgApex,
                      ConcurrentPerOrgLongTxn, and Concurrent requests limits are exceeded.</li>
                    <li>Salesforce governor limits are exceeded. For example, multiple SOQL queries, multiple
                      query rows, Apex CPU time limit exceeded, and the heap size is large.</li>
                    <li>Request timeout occurred and the system is unable to process the download for at
                      least three times, even when network is available. Sync engine then uses the standard
                      Salesforce REST API. If download for the tracked object fails regularly, an admin must
                      select the SF REST Enabled option for a tracked object. If this option is selected,
                      mobile devices directly use the standard Salesforce REST API instead of first trying
                      apex endpoints.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">Allow Null Values</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">If this option is selected, users can enter null values for a KPI.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">Show Pending Upload in Sync Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">Activates tracked object as part of the Sync Overviews Pending Upload section in
                  Sync Cockpit of mobile devices. Enabling this option activates the Condition field. Ensure
                  that you select the conditions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">Condition</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">
                  <p>Specifies a single condition based on which the Sync Overviews Pending Upload
                    section in Sync cockpit on mobile devices is populated and displayed. The condition is a
                    combination of three fields:</p>
                  <ul>
                    <li>Column name of the tracked object</li>
                    <li>Operator for the condition</li>
                    <li>Value for the condition.</li>
                  </ul>
                  <p style="margin-bottom:0;">Whenever you change a value of the Condition on the server, you must customize the
                    respective Customer Contract to reflect the change in mobile devices.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e133 ">Manage upload issues</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3927e136 ">
                  <p>Handles upload failures as a part of the Clear Upload Failures feature for a tracked object.</p>
                  <ul>
                    <li>When this option is selected, the failed records associated with the tracked object
                      are cleared from the upload queue. The sync status value for these failed records is
                      marked as Not Syncable within the casmobile.db file. These failed records can be synced
                      again after they’re updated.</li>
                    <li>When this option isn’t selected, the failed records associated with the tracked
                      object are cleared from the upload queue and are also deleted from the database.<ul>
                        <li>New records are deleted from mobile device database.</li>
                        <li>For existing records, mobile device retrieves the latest version of the record from
                          Salesforce during the next sync.</li>
                      </ul>
                    </li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
7. If you want the tracked object to sync the fields of a single field set only, select the field set in the Field Sets section.
    
    If you select a field set, the table on the mobile app shows only the fields of the selected field set. Otherwise, all the fields are synced. The table on the mobile app then shows all the fields of the tracked object.
8. In the Index List section, select the indexes that you can apply in the database tables associated with the mobile app.
    
    The indexes are created on the local database of a mobile device. You can add single indexes by selecting individual fields. You can also create composite indexes by creating a field set with all the fields of the index, and then selecting the field set in this section.
9. To include a record and its dependent records in the same transaction, in the Transactionally Dependent Lookup section, select the record.
10. To validate and execute the Where clause of the tracked object, click **Execute**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/images/icon_note.png)
    
    Note Some of the queried fields may not show in the results table. To view all the columns or queried fields, run the query in the developer console.
11. Save your changes.