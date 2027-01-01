---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c51811bb1c1db11b19757216f8580e589a5dac380ad2e29a2ed349ed62e0654
title: Set Up Salesforce CRM Connector for Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_connect_salesforce_org_with_ep_data_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_connect_salesforce_org_with_ep_data_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48399351d89dae66cf6d712e12bd9217a13ffb852ca5dfa77f70631255a86beb
description: Bring your Salesforce Personalization data into Data 360 from another Salesforce org using the Salesforce CRM Connector. You must have admin permissions for the org that you’re connecting.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Set Up Salesforce CRM Connector for Salesforce Personalization

Bring your Salesforce Personalization data into Data 360 from another Salesforce org using the Salesforce CRM Connector. You must have admin permissions for the org that you’re connecting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29894e43">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29894e43 ">To use <span>Data 360</span> for <span>Personalization</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29894e43 "><span>Data Cloud Architect</span></td>

          </tr>
        </tbody>
      </table>

When using the Salesforce CRM Connector, keep these considerations in mind.

- You can’t use the Salesforce CRM Connector to ingest big objects.
- Salesforce archives tasks and events that are over 1 year old. When ingesting data, these archived records aren’t included.
- The Salesforce CRM Connector uses Bulk API to extract data from Data 360. The concurrency limit for Bulk API extraction is 25 concurrent requests with a duration of 20 seconds or longer.

1. In Data 360, click Data Cloud Setup.
2. In the Quick Find box, enter Salesforce CRM, and select **Salesforce CRM**.
3. Click **New**.
4. Select the Salesforce org that has Data 360 provisioned, and click **Connect**.
5. Enter your login credentials.
6. Give the connection an identifiable name.
7. Review the connection details.

#### See Also

- [_Salesforce Help:_ Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&language=en_US)