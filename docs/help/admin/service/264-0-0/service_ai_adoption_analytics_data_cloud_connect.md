---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01eb6e80531d9a38a2ac0f5a4cf5adc0b95b852d30c405c1379a8f492274a6e8
title: Create a Data 360 Salesforce CRM Connection for Service AI Adoption and Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_ai_adoption_analytics_data_cloud_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_data_cloud_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 298d4b5f64130802c73cd7ee736f1dcfe23a6f516fe6bbdef732232c4028e64d
description: Before installing the Feature Usage data kit and Service AI Adoption and Analytics, connect Data 360 to Service Cloud.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create a Data 360 Salesforce CRM Connection for Service AI Adoption and Analytics

Before installing the Feature Usage data kit and Service AI Adoption and Analytics, connect Data 360 to Service Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35230e63">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35230e63 ">To manage <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35230e63 ">
              <p>Data Cloud Architect permission set</p>
              <p>OR</p>
              <p>Data Cloud User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud One User permission set for companion orgs</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35230e63 ">To install the Service AI Adoption and Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35230e63 ">Service AI Unified Analytics User permission set</td>

          </tr>

        </tbody>
      </table>

1. On the Service AI Adoption and Analytics setup page, go to the Setup tab.
2. In the Set Up Data 360 section, to set up Data 360 and connect to Tableau Next, click **Setup**.
3. Ensure that you have an internal Salesforce connection.
    1. If you don’t see any connections listed, click **Connect**. Then, click **Connect** again for the Salesforce org.
    2. If connections exist, make sure that you have a connection to the Salesforce org. If you don’t, click **New**, then click **Connect to a Salesforce org**, and click **Next**. Enter an alias for your Salesforce CRM connector and click **Proceed**.

Your Salesforce org is now connected as a data source and data action target.