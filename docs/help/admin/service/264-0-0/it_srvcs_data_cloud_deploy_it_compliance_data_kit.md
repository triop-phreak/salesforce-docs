---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc16a73c73ebe7ac9f1318e51a6d30d7b13ba8310995e6d5def61275a0aec12c
title: Deploy the IT Compliance Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_data_cloud_deploy_it_compliance_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_data_cloud_deploy_it_compliance_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49d1a6837338b25f07ae3ef4bbefb2e46a327c55e05ce06935104cde49757bcb
description: Deploy the IT Compliance data kit to ingest your risk, policy, audit, and evidence data into Data Cloud. After you assign a data space and deploy the IT Compliance Bundle, your compliance data is mapped to data model objects that power the Compliance Analytics dashboards.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Deploy the IT Compliance Data Kit

Deploy the IT Compliance data kit to ingest your risk, policy, audit, and evidence data into Data Cloud. After you assign a data space and deploy the IT Compliance Bundle, your compliance data is mapped to data model objects that power the Compliance Analytics dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> and <strong>Developer</strong> Editions with IT Service and <span>Data 360</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132715e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132715e68 ">To deploy the IT Compliance data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132715e68 ">
              <p>Salesforce org: System Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data 360 org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

When you turn on Intelligence for IT Compliance, the IT Compliance data kit (`sfm_IT_Compliance_FBDK`) is installed in your org. TThe data kit contains the IT Compliance Bundle (`sfm_IT_Compliance_Bundle`), which uses the Salesforce CRM connector. Assign a data space and deploy the bundle to ingest your compliance data into Data Cloud.

1. Assign the data space that the IT Compliance data kit deploys into.
    1. From Setup, in the Quick Find box, enter Salesforce Go, select **Salesforce Go**, and then open **Intelligence for IT Compliance**.
        
        If you don't see this option, refresh your page, or log out and log back in with your admin user credentials.
    2. Confirm that **Turn on Intelligence for IT Compliance** is on.
    3. In the **Set Up the Basics** section, under **Connect Your Data Sources to Data Cloud**, next to **Assign Data Space**, click **Configure**.
    4. Select the data space that contains the IT Compliance data for the intelligence dashboards, and then save your changes.
2. Open the IT Compliance data kit.
    1. In the **Set Up the Basics** section, next to **Deploy Data Kit**, click **Go to Setup**.
        
        Alternatively, from Setup, in the Quick Find box, enter Data Kits, select **Data Kits**, and then select **IT Compliance**.
    2. On the **Data Kit Contents** tab, confirm that the **IT Compliance Bundle** and its bundle items appear.
3. Deploy the IT Compliance Bundle.
    1. Click **Data Kit Deploy**.
    2. In the **Deploy** dialog, select your **Data Space**.
    3. Select **sfm\_IT\_Compliance\_Bundle**, and then in **Org ID**, enter the ID of the org that contains your compliance data.
    4. Click **Deploy**.
        
        The deployment ingests the compliance data streams and maps them to the data model objects in your data space. You can track progress on the **Deployment History** tab.

After the data kit is deployed, return to **Intelligence for IT Compliance** in Salesforce Go to assign permission sets in **Manage User Access** and to install the Compliance Analytics dashboards and semantic model.