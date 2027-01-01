---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d197f0d54965aebd7aaad3216bca8495a0b133ddd9995c6f886d3361cc67550
title: Set Up and Turn On Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_setup_provision.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e461934b8185cf016f6b77ba56f704106314165eb70ec4fd8c81a396f545ece1
description: Capture, unify, segment, and activate your customer data with Data 360. Automatic provisioning occurs for most orgs that have a Data Cloud license. However, if auto provisioning isn't available or if you’re working in a Developer Edition or sandbox org, you must manually enable it.
products:
  - Data 360
release: "264"
---
# Set Up and Turn On Data 360

Capture, unify, segment, and activate your customer data with Data 360. Automatic provisioning occurs for most orgs that have a Data Cloud license. However, if auto provisioning isn't available or if you’re working in a Developer Edition or sandbox org, you must manually enable it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d164631e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164631e60 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164631e60 ">
              <p>System Admin profile AND </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

![The Data Cloud Setup interface with the mouse selecting Data Cloud Setup from the Setup menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloudSetup_21Sep2026.jpg)

To provision Data 360 manually, follow these steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Enable Data 360 on a new or an existing Salesforce org.

1. From the standard Setup dropdown, go to **Data Cloud Setup**.
    
    If you don’t see this option, refresh your page, or log out and then log back in with your admin user credentials.
2. To enable Data 360, click **Get Started**.

Setup can take a few minutes. After setup finishes, Data 360 admins can continue with the configuration and user setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

When a new org gets a Data 360 license, Salesforce sends an admin welcome email. If you didn’t receive an email, need Data 360 moved to a different org, or need a Data 360 license, contact your account executive.