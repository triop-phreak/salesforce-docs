---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 444c1b3fa494dfc5a57aa8000ea5667a820d61af91f4007523ba6ddb31f45593
title: Upload the JSON File of a Modified Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_upload_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_upload_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51f6c4406e2736e3cb22a02315621a4700cc2dc2b0e55797685d0fb2b9b47e31
description: Upload the modified JSON file of the Data Processing Engine (DPE) definition that contains the debug nodes in the Data Processing Engine builder.
products:
  - Manufacturing
release: "264"
---
# Upload the JSON File of a Modified Data Processing Engine Definition

Upload the modified JSON file of the Data Processing Engine (DPE) definition that contains the debug nodes in the Data Processing Engine builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55703e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55703e63 ">To create a definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55703e63 ">
              <ul>
                <li>Customize Application</li>

                <li>Modify All Data</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Open the Data Processing Engine definition that you want to replace.
3. Ensure that the DPE definition is deactivated.
4. Click ![Upload definition button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_upload.png), and then click **Upload File**.
5. Select the JSON file of the modified DPE definition from your system.
    
    ![The Upload Data Processing Engine definition modal in the Data Processing Engine builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_upload_json.png)
6. Click **Upload**.
7. Click **Save**.

Activate this DPE definition and run it as required.