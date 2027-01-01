---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cf14edcfbdd2792092c346a3fbfe6c702c99d3712560e6ac748cfde95d01534
title: Deploy Personalization Foundational Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_deploy_foundational_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_deploy_foundational_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23170e967fafaa09b00f3802042386cebe98eccce8040397ae13c7106ca22a4f
description: Deploying Salesforce Personalization foundational data installs objects and preconfigured insights required for Personalization to function with Data 360.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Deploy Personalization Foundational Data

Deploying Salesforce Personalization foundational data installs objects and preconfigured insights required for Personalization to function with Data 360.

To help with required Data 360 setup, a data kit is installed after you purchase Salesforce Personalization. The data kit contains foundational data necessary for Personalization to work with Data 360.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important

We recommend that you install and configure Data 360 before setting up Personalization and deploying foundational data.

Deploying Personalization foundational data installs and configures required components and configurations in the data space that you select.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.03003003003003%">
          <col style="width:69.96996996996997%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8841e73">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8841e76">Deployment</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e73 ">Data Model Objects (DMOs)</td>

            <td data-label="Deployment" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e76 ">
              <p dir="ltr">These data model objects (DMOs) are installed:</p><a name="persnl_setup_deploy_foundational_data__ul_qsp_2w2_5cc"><!-- --></a>
              <ul id="persnl_setup_deploy_foundational_data__ul_qsp_2w2_5cc">
                <li dir="ltr"><span>Personalization Point</span> DMO</li>

                <li dir="ltr">Personalization Decision DMO</li>

                <li dir="ltr"><span>Personalization Content Schema</span> DMO</li>

                <li dir="ltr">Personalizer DMO</li>

                <li dir="ltr">PersonalizationLog DMO</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e73 ">Connectors and Data Streams</td>

            <td data-label="Deployment" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e76 ">
              <p dir="ltr">A Salesforce CRM data stream is created for these DMOs:</p><a name="persnl_setup_deploy_foundational_data__ul_qxf_3x2_5cc"><!-- --></a>
              <ul id="persnl_setup_deploy_foundational_data__ul_qxf_3x2_5cc">
                <li dir="ltr"><span>Personalization Point</span> DMO</li>

                <li dir="ltr">Personalization Decision DMO</li>

                <li dir="ltr"><span>Personalization Content Schema</span> DMO</li>

                <li dir="ltr">Personalizer DMO</li>

                <li dir="ltr">PersonalizationLog DMO</li>

              </ul>
              <p style="margin-bottom:0;">The ingestion API connector and data stream is created for the Personalization
                Log DMO (including the Ingestion API Schema File)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e73 ">Object Mapping</td>

            <td data-label="Deployment" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e76 ">Installed DMOs are fully mapped during data stream creation.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e73 ">Calculated Insights</td>

            <td data-label="Deployment" class="slds-cell-wrap" style="vertical-align:top;" headers="d8841e76 ">
              <p dir="ltr">These calculated insights are installed, but must be manually
                scheduled:</p><a name="persnl_setup_deploy_foundational_data__ul_zrj_5x2_5cc"><!-- --></a>
              <ul id="persnl_setup_deploy_foundational_data__ul_zrj_5x2_5cc">
                <li dir="ltr">Daily Personalization Uniques</li>

                <li dir="ltr">Daily Personalization Requests</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To deploy foundational data:

1. In the org containing your Personalization install, click **Setup** and select **Personalization Setup**.
2. Under Personalization Setup Options, click the **Foundational Setup** tab.
3. In the Deploy Foundational Data section, click **Select Data Space**.
4. Select a data space that you want to deploy foundational data to and click **Deploy**.