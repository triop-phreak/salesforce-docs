---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ebb5531583307321e7a4099f8577aceee1c8fa9ed8f81ab406ca875595dc70d
title: Verify Data Kit Installation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_services_program_verify_data_kit_installation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_program_verify_data_kit_installation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdf68ac426df492f5fcea7327b7fa63ce201994de661fe3f35e85afd52bc5867
description: Verify that your data kit is installed and the required Data Model Objects (DMO) are created.
products:
  - Life Sciences
release: "264"
---
# Verify Data Kit Installation

Verify that your data kit is installed and the required Data Model Objects (DMO) are created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237710e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237710e68 ">To install a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237710e68 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important In Setup, on the Installed Packages page, verify that the Salesforce Standard Data Model SSOT version is 1GP or later. If the version is older than 1GP, contact your Salesforce account executive.

1. From Setup, in the Quick Find box, enter Data Kits and select **Data Kits**.
2. Verify that your installed data kit and the details of the data kit package are visible.
3. To ensure that all your associated data streams and mappings are created, from the App Launcher, find and select **Data Cloud**.
4. To ensure that your data model objects are ingested into Data 360, select the **Data Model** tab.