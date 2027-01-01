---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51f7df070f7f889020bf85a6ef10075f2603251500bc7ffc432250f75ca650ba
title: Configure an API Token for Personalization Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_connector_api_token.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_api_token.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b90c7a72a64a5255884ed1db6d820bb5038bc4dee9e8f659ba7174c98e0e8611
description: You need an API token when integrating Marketing Cloud Personalization with Sales and Service Cloud. Use API tokens to authenticate and authorize all API requests to Personalization's REST API.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure an API Token for Personalization Experiences

You need an API token when integrating Marketing Cloud Personalization with Sales and Service Cloud. Use API tokens to authenticate and authorize all API requests to Personalization's REST API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87994e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87994e38 ">To configure an API token:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87994e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. Log in to Personalization.
2. From the bottom section of the main navigation, select **Security** | **API Tokens**.
3. Click **Create Token**.
4. Select only these permissions—**Can access API**, **Can send events**, and **Is enabled.**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Personalization doesn’t currently support restricting API tokens to specific datasets for the Personalization for Sales and Service Cloud managed package. Specifying any datasets in the **Restrict to Specific Datasets** field disables the API token for use with the Sales and Service Cloud manage package.
5. Click **OK**. A dialog box opens stating that the token has been created and shows the Download API Key Credentials dialog appears. Don’t close this dialog box.
6. From the dialog box, copy the **API Key ID** and the **API Key Secret**.
7. Click **Download CSV File** and store the file in a secure location.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note These values can be used to access your data in Personalization, so download and store them securely. After you close this dialog, you can’t access these values again.
8. After you copy and download the API key ID and API key secret, click **Close** to close the dialog.