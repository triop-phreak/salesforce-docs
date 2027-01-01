---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a27d62e5663c1f1eb27070ad2b6107ba5b64dd1b7be3b21700446589bb56e2de
title: Set Up a Marketing Cloud Engagement Connection in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_set_up_marketing_cloud_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_marketing_cloud_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a560e40c17407e81b8a0ce7151109948dc2d46f9301bb3e938cd7c947c173cc6
description: After you create your Data 360 instance, control the scope of data ingestion and activation from Marketing Cloud Engagement and other sources. Before integrating with Data 360, make sure that your Engagement user’s default business unit (BU) is set to the Enterprise ID (EID). Set up your data sources to tell Data 360 where to pull data from, also known as ingest, for data mapping and segments. You can connect multiple EIDs to a single Data 360 org, where each EID has its own connection to Data 360. For each of these connections, you can set up multiple data streams using data bundles or data extensions. Each connection also has its own business unit-to-data space mapping configuration. Data 360 supports only Engagement Enterprise 2.0 account connections.
products:
  - Data 360
release: "264"
---
# Set Up a Marketing Cloud Engagement Connection in Data 360

After you create your Data 360 instance, control the scope of data ingestion and activation from Marketing Cloud Engagement and other sources. Before integrating with Data 360, make sure that your Engagement user’s default business unit (BU) is set to the Enterprise ID (EID). Set up your data sources to tell Data 360 where to pull data from, also known as ingest, for data mapping and segments. You can connect multiple EIDs to a single Data 360 org, where each EID has its own connection to Data 360. For each of these connections, you can set up multiple data streams using data bundles or data extensions. Each connection also has its own business unit-to-data space mapping configuration. Data 360 supports only Engagement Enterprise 2.0 account connections.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you set up an Engagement connection before the Spring ‘22 release, skip to step 13 to enable the BU aware integration between Data 360 and Engagement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152255e52">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e52 ">To access Data Cloud Setup:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e52 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e52 ">To connect to an Engagement account:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e52 ">Administrator AND Marketing Cloud Administrator Roles must be assigned to the Engagement
              account user.</td>
          </tr>
        </tbody>
      </table>

1. From Setup, click **Data Cloud Setup**.
2. Under Salesforce Integrations and Marketing, select **Marketing Cloud Engagement**.
3. To create a new connection, click **New** and enter a name for the connection.
4. Click **Save**.
    
    If you want to reconfigure an existing connection, select the connection from the list of connections, and select **Edit** from the menu.
5. To provide your Engagement credentials for authentication, click **Manage**.
    
    During connection setup, if you are already logged in on a Marketing Cloud account, Data 360 assumes the credentials for that account and begins configuring a connection. If you intend to connect to a different Marketing Cloud account than the one that is currently logged in, you must log out of the account from the Marketing Cloud Engagement Authentication page.
6. Enter the Engagement username and password.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important To prevent service disruptions, use a dedicated Marketing Cloud API user account for integration with Data 360. If your password expires, activations fail to publish new or updated segments to Engagement until the password is updated. A Marketing Cloud API user's password doesn’t expire.
7. To enable the channels so that Data 360 can pull in data, click **Manage** for Setup bundles to ingest into Data 360.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Make sure to enable the channels for the Data Extension Data Streams to be enabled. If the bundles aren't set up, Marketing Cloud Engagement won't be available as an option when creating a new Data Stream.
8. To enable the highlighted channels so that Data 360 can pull in data using the Data Cloud Starter Bundles, click **Start**.
9. Data bundle sources appear. Use data bundles to quickly and easily create multiple data streams to ingest system-owned data from Engagement. You can manually add more data extensions afterward.
    
    Data 360 creates a set of automations and automation activities in Automation Studio to support data ingest. These automations transfer data between the two products. Don’t alter or edit these activities.
10. To select which business units to ingest data from, click **Manage**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If you skip this step, Marketing Cloud Engagement will not be available as an option in the Data streams tab when creating a new Data Stream.
11. From Setup, use the arrows (1) to select the business unit name to add, remove, or move.
    
    The top-level business unit is preselected and can’t be deselected because all subscriber data for the email channel is at that level.
    
    ![Select BUs for Data Ingestion](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_select_bu_for_ingest.png)
    
    When you select a new business unit, Data 360 ingests only 90 days of historical data for the business unit.
12. To enable business unit mapping, click **Save**.
13. To select which business units to activate segments to, click **Manage**.
    
    If you don’t want to ingest any data from business units and only want to activate data to the Marketing Cloud Engagement account, click **Skip**.
14. Use the arrows to add or remove business units in Selected business units.
    
    You can select any number or combination of business units independent of the BUs selected for ingest.
15. To automatically map Engagement subscriber data to the Affiliation Data Model Object (DMO), enable **Allow Profile Business Unit Mapping Data**.
    
    Enabling **Allow Profile Business Unit Mapping Data** is permanent and can’t be undone. The new SFMC Subscriber BU Mapping Data Stream is created and mapped to the Affiliation DMO. Data can take up to 24 hours to appear in the Affiliation DMO. Until data is ingested into the Affiliation DMO, activations are sent to Engagement as shared data extensions. After successful ingestion, activations are sent as data extensions automatically. Because the SFMC Subscriber BU Mapping Data Stream gets a full refresh one time a day, view the refresh history for the latest status details.
16. Map other data to the Affiliation DMO.
    1. Create a relationship between the Party field of the Affiliation DMO and the Individual Id field of the Individual DMO with the cardinality of ManyToOne.
    2. Create a data stream and map data to the Affiliation DMO.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Affiliation DMO Fields">
                <caption>Affiliation DMO Fields</caption>
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152255e253">Field Label</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152255e255">Field API Label</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152255e257">Description</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152255e259">Mapping Requirements</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e253 ">Affiliation ID</td>
                    <td data-label="Field API Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e255 ">ssot__Id__c</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e257 ">Unique value for each individual.</td>
                    <td data-label="Mapping Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e259 ">Required</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e253 ">Party</td>
                    <td data-label="Field API Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e255 ">
                      <p style="margin-bottom:0;">ssot__PartyId__c</p>
                    </td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e257 ">
                      <p>Information about the individual.</p>
                      <p style="margin-bottom:0;">The default mapping is to the Engagement Subscriber Key field.</p>
                    </td>
                    <td data-label="Mapping Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e259 ">Required</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e253 ">Affiliated To</td>
                    <td data-label="Field API Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e255 ">ssot__AffiliatedTo__c</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e257 ">
                      <p>Information about the business unit. For example, brand or region.</p>
                      <p>Default mapping is to the Engagement MID.</p>
                      <p style="margin-bottom:0;">This field ensures activations are sent to the right business unit in Engagement.</p>
                    </td>
                    <td data-label="Mapping Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e259 ">Required</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e253 ">Affiliation Type</td>
                    <td data-label="Field API Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e255 ">ssot__AffiliationType__c</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e257 ">Type or category of the affiliation. For example, product category or
                      other granular details.</td>
                    <td data-label="Mapping Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d152255e259 ">Optional</td>
                  </tr>
                </tbody>
              </table>

- **[Update your Connection’s Credentials After a Connection Failure](https://help.salesforce.com/s/articleView?id=data.c360_update_connection_after_failure.htm&release=264.0.0&type=5)**  
    If you receive a notification that one or more Marketing Cloud Engagement connections has failed, update your credentials to fit the issue.

#### See Also

- [_Salesforce Help_: Business Unit Aware Integration: Marketing Cloud and Data 360 (PDF)](https://resources.docs.salesforce.com/242/latest/en-us/sfdc/pdf/cdp_bu_aware_guide.pdf)