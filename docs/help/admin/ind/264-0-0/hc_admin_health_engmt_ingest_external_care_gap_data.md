---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8b96c2b5b4e539a55ad4464c0657e836b28977f550a46b9b964c06f76ec62bc
title: Ingest Care Gap Data and Associated Records from External Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_ingest_external_care_gap_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_ingest_external_care_gap_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24fd866ae20314b85a90f171bf1a3eb6ef07d35c018def6f7d5677ff275db55b
description: Connect an external system, such as an electronic medical record (EMR), to Data 360 so care gap data and associated records flow in for unified patient and member outreach. Create an Ingestion API connector, then deploy the External Care Gap Integration Data Kit to map the incoming records to Health Cloud data model objects.
products:
  - Health
release: "264"
---
# Ingest Care Gap Data and Associated Records from External Systems

Connect an external system, such as an electronic medical record (EMR), to Data 360 so care gap data and associated records flow in for unified patient and member outreach. Create an Ingestion API connector, then deploy the External Care Gap Integration Data Kit to map the incoming records to Health Cloud data model objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d70440e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70440e66 ">To access Data Cloud Setup and deploy the data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70440e66 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Deploy this data kit only when care gap data resides in an external system, not when it’s already in Health Cloud.

Before you begin, [Set Up Data 360 for Health Engagement Patient and Member Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_data_360.htm&release=264.0.0&type=5 "Deploy the data kits required to set up Health Engagement patient and member outreach. Then, review the identity resolution, data graphs, and segments."). Do not create Ingestion API data streams or DMO mappings manually. The data kit creates them upon deployment.

1. Create an Ingestion API connector for the external source.
    
    1. From Setup, in the Quick Find box, enter Ingestion API, and then select **Ingestion API**.
    2. Click **New**, enter a name for the source, and save.
    
    Create the connector only. Don't upload a custom schema, and don't create data streams. When you deploy the External Care Gap Integration Data Kit, the kit links its schema to this connector and creates the streams and mappings.
2. Deploy the External Care Gap Integration Data Kit against the connector that you created.
    
    1. From Setup, in the Quick Find box, enter Health Engagement, and then select **Health Engagement Settings**.
    2. In the Patient and Member Outreach tab, go to the Set Up Data 360 for Health Engagement Patient and Member Outreach section.
    3. For Install External Care Gap Integration Data Kit, click **Deploy Data Kit**.
    4. Select the Ingestion API connector that you created, and complete the installation.
    
    Data 360 creates the care gap ingestion streams and maps them to data model objects. The connector status changes from Needs Data Stream to In Use.
3. Get credentials for Data 360 ingestion.
    1. From Setup, in the Quick Find box, enter External Client App Manager, and then select **External Client App Manager**.
    2. Click **New External Client App** and enter the required details.
    3. Under **API (Enable OAuth Settings)**, select **Enable OAuth**.
    4. Add these OAuth scopes:
        
        - Manage Data 360 Ingestion API data (cdp\_ingest\_api)
        - Manage user data via APIs (api)
        - Perform requests at any time (refresh\_token, offline\_access)
    5. Deselect **Issue JSON Web Token (JWT)-based access tokens for named users**.
    6. Save the app.
    7. In Settings, go to OAuth Settings, and copy the Consumer Key and Consumer Secret.
4. Get the API URLs for the connector.
    1. From Data Cloud Setup, in the Quick Find box, enter Ingestion API, and then select **Ingestion API**.
    2. Select your connector, and then select **Manage**.
    3. In the **Integration Guide** panel, copy Tenant Specific Endpoint, and then select **Download All Object Endpoints**.
5. Share the credentials and API URLs with your developers.
    1. Provide the Consumer Key, Consumer Secret, Tenant Specific Endpoint, and the downloaded object endpoints file to your developers.
        
        Developers use these credentials to authenticate and send care gap records to the object endpoints through streaming or bulk ingestion.
6. Confirm that the records appear in Data 360.
    
    1. From the App Launcher, find and select **Data 360**.
    2. Click the **Data Explorer** tab, and select the mapped data model object.
    
    The mapped data model object shows the care gap records that your developers sent through the Ingestion API.

Now that you've ingested care gap data from an external system, match those records to Health Cloud patients and include them in the Care Gap Closure segment and Care Gap Closure data graph so your users can run patient and member outreach. See [Set Up Data 360 for Health Engagement Patient and Member Outreach](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_data_360.htm&release=264.0.0&type=5 "Deploy the data kits required to set up Health Engagement patient and member outreach. Then, review the identity resolution, data graphs, and segments.").