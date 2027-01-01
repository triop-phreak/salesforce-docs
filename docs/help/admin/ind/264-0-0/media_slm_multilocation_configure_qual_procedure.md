---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3e9e5d87e8bc5d1071ba55d28ec85e8ba229691a253d514fe72d9be26d5cb58
title: Configure Qualification Rules Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_configure_qual_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_configure_qual_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 400496895877e95d349bff6b47bb59465d18112e7b84c155da349c4c3c7b1995
description: Update the context definition for your qualification rules procedure to make sure that it references the correct data structure for multi-recipient product discovery.
products:
  - Media
release: "264"
---
# Configure Qualification Rules Procedure

Update the context definition for your qualification rules procedure to make sure that it references the correct data structure for multi-recipient product discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9154e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9154e62 ">To update a qualifications rule procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9154e62 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Qualification Procedures**.
2. Open **Product Discovery Qualification Procedure**.
3. Save the procedure with a new name.
4. Click **Edit**, and from the list of context definitions, select **MultiRecipientProductDiscovery**.
5. Activate the qualification procedure.