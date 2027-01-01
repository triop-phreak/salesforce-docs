---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 023a8cdb66cd1e9f9272910a9b6eaa96151be187d00db6459dc97c47a8483221
title: Create a Compliance Test
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_compliance_test_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_compliance_test_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc23fbf058a20292b8af8623fe3a3f3d8dca81df7d9ca349bbaa6824ec00cb04
description: Verify that compliance controls are functioning effectively by creating a compliance test. Testing makes sure that controls maintain their effectiveness over time and across different operational scenarios.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Compliance Test

Verify that compliance controls are functioning effectively by creating a compliance test. Testing makes sure that controls maintain their effectiveness over time and across different operational scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3413e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3413e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3413e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Tests**.
3. Click **New**, and then complete the fields.
    
    For more information about the fields, see Compliance Tests.
4. Save your changes.
5. Associate a Compliance Control Version with the Compliance Test.
    1. On the Compliance Test record, click the **Related** tab.
    2. In the Compliance Control Version Tests related list, click **New**.
    3. In the Compliance Control Version, search for a Compliance Control Version to relate to the Compliance Test.
    4. Save your changes.