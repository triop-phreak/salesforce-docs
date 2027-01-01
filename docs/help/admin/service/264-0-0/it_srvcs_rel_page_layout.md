---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a2cae2d7567d494be3fa231b9f166ab9e7f32a5c29c8189afb8732b9ac4082b
title: Customize the Release Page Layout and Record Page for IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rel_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rel_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aead8abd45ce31304a0d5633ae664c0feb9bfaa574a95b7b98702d367c6d6d5a
description: Customize the release page layout and configure the record page to capture key details for Release Management. Add required fields, related lists, and the action plan component to track dependencies and align processes with your business needs.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Customize the Release Page Layout and Record Page for IT Service

Customize the release page layout and configure the record page to capture key details for Release Management. Add required fields, related lists, and the action plan component to track dependencies and align processes with your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32326e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32326e72 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32326e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To use configuration items in release records, enable Confirguration Management Database (CMDB).

1. Customize fields or define new custom fields and picklist values to suit organizational needs.
    - [Add, edit, delete, and customize object fields](https://help.salesforce.com/s/articleView?language=en_US&id=platform.viewing_fields.htm&type=5).
    - [Add or edit picklist values of existing object fields](https://help.salesforce.com/s/articleView?language=en_US&id=platform.updating_picklists.htm&type=5).
2. Add components to the release record page to view and manage affected and impacted configuration items.
    1. Open a release record.
    2. From the Setup menu, select **Edit Page**.
    3. In the Lightning App Builder, drag and drop **Related Affected Config Items** and **Related Impacted Configuration Items** components to the desired region on the page.
        
        These components are available only when Configuration Management Database (CMDB) is enabled.
    4. Click **Save**.
    5. Click **Activate** to make the page available in Lightning Experience.
3. Add the Action Plans List component to the Release page. See [Add Action Plans to Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_add_to_fsc_pages.htm&language=en_US).