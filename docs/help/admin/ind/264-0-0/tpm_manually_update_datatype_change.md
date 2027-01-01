---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dbd568d8f39ca45fee2862039091ed3397ef5d65ebbf4b67a0b5a9dbf7894f1
title: Manually Trigger the Data Type Update in the Processing Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_manually_update_datatype_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_manually_update_datatype_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66a52d21cadcbaaad7408dd19282592aa92ce75f49e3fbb6ac0333221c21a427
description: Resolve SF Data Sync errors after a Products object's field change by manually triggering a data type update in the processing service.
products:
  - Consumer Goods
release: "264"
---
# Manually Trigger the Data Type Update in the Processing Service

Resolve SF Data Sync errors after a Products object's field change by manually triggering a data type update in the processing service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select the TPM\_SF\_Data\_Sync\_Worker permission set.
3. Select **Object Settings**.
4. Select the Products object, and then click **Edit**.
5. Find the field whose data type changed, and deselect **Read Access** and **Edit Access**.
6. Save your changes.
7. From the App Launcher, find and select **SF Data Sync**.
8. Select the Product object, and then click **Re-Sync**.
9. Edit the TPM\_SF\_Data\_Sync\_Worker permission set again.
10. Find the field again, and select **Read Access**.
11. Save your changes.
12. Select the Product object, and then click **Re-Sync**.