---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1472d57d3ef043a333f77fb5fd26ea3167c3eeba5a351e3d5ba1dd0db141e61d
title: Get Version Information About a Loaded Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_view_dataset_load_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_view_dataset_load_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ace8f165f15b838ecc1e83e2dc424d721c152f152784d50d281a61ff1907d64
description: When you load a reference dataset from Net Zero Marketplace to Net Zero Cloud, Net Zero Cloud creates a reference data load log record to identify the user who loaded the dataset and the version that the emission factor was created from.
products:
  - Net Zero
release: "264"
---
# Get Version Information About a Loaded Dataset

When you load a reference dataset from Net Zero Marketplace to Net Zero Cloud, Net Zero Cloud creates a reference data load log record to identify the user who loaded the dataset and the version that the emission factor was created from.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18917e78">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18917e78 ">To enter and modify emissions factors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18917e78 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select an emissions factor.
2. Open a record.
3. To view the dataset information, click the record ID value in the Reference Data Load Log field.