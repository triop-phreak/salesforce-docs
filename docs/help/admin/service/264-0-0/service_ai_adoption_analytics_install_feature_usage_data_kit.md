---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9679930ad7ea85ad3319d7678d9a31c266a71c81861056a68651340fc767e6f
title: Install the Feature Usage Data Kit for Service AI Adoption and Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_ai_adoption_analytics_install_feature_usage_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_install_feature_usage_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6da5c3477c2e17e2514e7bbb1d8de94fb2c6d4ff4e8b22786ca80aa26f1c059
description: The Feature Usage data kit includes the necessary data streams, data model objects, and data mappings for Service AI Adoption and Analytics.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Install the Feature Usage Data Kit for Service AI Adoption and Analytics

The Feature Usage data kit includes the necessary data streams, data model objects, and data mappings for Service AI Adoption and Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63326e57">Permission
              Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63326e57 ">To manage <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63326e57 ">
              <p>Data Cloud Architect permission set</p>
              <p>OR</p>
              <p>Data Cloud
                User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud One User permission set for companion orgs</p>
            </td>

          </tr>

        </tbody>
      </table>

1. From the App Launcher, find and open **Data Cloud**.
2. In Data Cloud, go to the Data Streams tab and click **New**.
3. Select **Installed Data Kits & Packages** and click **Next**.
4. Select your org’s default data space and from the Data Kits tab, click **Feature Usage Data Kit**.
5. Select the Feature Usage bundles and click **Next**.
6. Create a web connector.
    1. Click **New Connector**.
    2. Enter feature\_usage\_web\_ingestion\_ui name and select **Website** connector type.
    3. Save your changes.
    4. Click **Next**, then deploy the connector.
7. Next, create a Server to Server connector.
    1. Repeat steps 2 to 5.
    2. Click **New Connector**.
    3. Enter feature\_usage\_web\_ingestion\_server name and select **Server to Server** connector type.
    4. Save your changes.
8. Click **Next**, then deploy the data stream.