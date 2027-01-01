---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e924a94c3d4a29a5029847b51d66b3a49ae4fe1ddc2e9d4c5cd8eb584f38873e
title: Create and Activate a Service Process Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c2087792a1444e3f4687a2a239213e379a959daef57406cc120ef952f9babc3
description: Create a service process definition in the Service Process Studio and activate it so that when a patient service rep files an appeal, the case record gets linked with the relevant application form ID.
products:
  - Life Sciences
release: "264"
---
# Create and Activate a Service Process Definition

Create a service process definition in the Service Process Studio and activate it so that when a patient service rep files an appeal, the case record gets linked with the relevant application form ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224448e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224448e54 ">To create service process definition</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224448e54 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industry Service
                Excellence permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

Prerequisite: Make sure that the Industry Service Excellence permission set is assigned to the admin and patient service reps.

Financial Assistance Program comes with an out-of-the-box service process definition template, Appeal Extension. You must create a service process definition by using this template and then activate it.

1. From Setup, in the Quick Find box, find, and select **Service Process Studio**.
2. Click **New Service Process**.
3. Click **Create From Template**.
4. Click **Appeal Extension**, and click **Save and Launch**.
5. On the Details tab, enter API Name as AppealExtension.
6. Click the Fulfillment Flow tab. Or, click **Next**, and skip to the Fulfillment Flow tab by clicking **Next** on each tab.
7. Click **Activate**.

#### See Also

- [Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.service_process_studio.htm&language=en_US)
- [_Service Process Studio_: Create and Activate Service Process Definitions](https://help.salesforce.com/s/articleView?id=ind.spd_create_service_process_definitions.htm&language=en_US)