---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b89a6cbab58a8640895ebd38dde71c4b66167a5b0115ae4dc04247c1241e3efc
title: Set Up Data 360 for Patient and Member Outreach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_set_up_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09021808da948e09833617046f1a72fb0eea8eea6fece987f02d1c1f38e5f187
description: Deploy the data kits required to set up Health Engagement patient and member outreach. Then, review the identity resolution, data graphs, and segments.
products:
  - Health
release: "264"
---
# Set Up Data 360 for Patient and Member Outreach

Deploy the data kits required to set up Health Engagement patient and member outreach. Then, review the identity resolution, data graphs, and segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62613e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62613e67 ">To configure Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62613e67 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

Don't install the **External Care Gap Integration Data Kit** unless care gap data resides in an external system, such as an electronic medical record. For more information, see Ingest Care Gaps and Associated Records from External Systems.

1. From Setup, in the Quick Find box, enter Health Engagement Settings and select **Health Engagement Settings**.
2. In the Patient and Member Outreach tab, go to the **Set Up Data 360 for Health Engagement Patient and Member Outreach** section.
3. To access the DMOs and data mappings required for patient and member outreach, deploy the HealthCloud Administrative, HealthCloud Clinical, HealthCloud Care Management, and Health Engagement data kits.
    
    1. For each data kit, click **Deploy Data Kit**.
    2. Select a data space.
    3. Click **Deploy**.
    
    Make sure to deploy the HealthCloud Administrative data kit first, followed by the HealthCloud Clinical, HealthCloud Care Management, and Health Engagement data kits. The Health Cloud Administrative and Clinical data kits contain components used in the Health Engagement data kit.
4. Review the Care Gap Closure identity resolution, Care Gap Closure Segment, Care Gap Closure Data Graph, and the Unify Health Risk Details batch data transform. Schedule the batch data transform as required.