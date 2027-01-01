---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9dea23822e820446a0b5d9c321fb0f44331310da0ca266d6eff135a094086f
title: Configure the Data 360 Connector in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_data_cloud_configure_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_configure_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb0c2c9c996bc24846bba60c523477cede75a1bfa39068102b122befefcd66fc
description: After you create your Data 360 instance, connect to Account Engagement to drive calculated insights and create segments in Data 360.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure the Data 360 Connector in Account Engagement

After you create your Data 360 instance, connect to Account Engagement to drive calculated insights and create segments in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111972e52">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111972e52 ">To configure the <span>Data 360</span> Connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111972e52 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
2. Edit the Data 360 connector settings.
3. For ingestion, choose a Lookback Date that's up to 2 years before today.
4. Save the connector.
5. After you create and deploy your data streams, return to the Account Engagement Data 360 connector, and then click **Resume Sync**.

After you configure the Data 360 connector in Account Engagement, [ingest your account engagement data to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import.htm&language=en_US).