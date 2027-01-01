---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52c128bbd2096d079ae3ebbfd7b57aed4ccf39fb185eddd4b2f0b11e946a60b8
title: Update the Data Cloud Connector Permissions in Customer Signals Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_update_vad_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_update_vad_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74461211f559850a69c99a2e195a73810df9dcecfb724085873e9ea0cbf5d635
description: To ingest objects and fields into Data 360, update the Data Cloud Connector permission set in your org .
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Update the Data Cloud Connector Permissions in Customer Signals Intelligence

To ingest objects and fields into Data 360, update the Data Cloud Connector permission set in your org .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions with Data 360, and the Customer Signals Intelligence add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2603e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2603e74 ">To enable Customer Signals Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2603e74 ">
              <p style="margin-bottom:0;">Data Cloud Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter users, and then select **Permission Sets**.
2. Click **Data Cloud Salesforce Connector**.
3. Select **System Permissions**.
4. Click **Edit**.
5. Search for **Enable Chatter** and enable it.
6. Open **Object Settings**.
    
    ![Open object settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-customer_experience_intelligence-264-0-0-production-enus/bc445101-86f1-4f87-866a-b02f744e34e3/customer_experience_intelligence/images/csi_object_settings.png)
7. Select the object that you want to ingest into Data 360.
8. To change the object permissions, click **Edit**.
9. Click **Edit**.
10. Enable View All Records permissions for these objects ensuring Read Access for each field:
    
    - Account
    - Contact
    - Lead
    - User
    - Case
    - Surveys
    - Surveys Response
    - Messaging Sessions
    - Messaging Users
    - Product2
    - Customer Experience Intelligence Transformer Setups
    - CustIntelligenceJourneyStg