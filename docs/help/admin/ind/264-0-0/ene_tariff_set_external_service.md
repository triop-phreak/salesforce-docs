---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98e25ea96a506d7d9e740c4e5ab079b6a7decfe06d8649d51598c6b4a6d9c0e2
title: Set Up External Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_tariff_set_external_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_tariff_set_external_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8db195865c6dbeceaa137c35c5aa19e35f7d64d97ed8df511f3921957f8565b
description: To integrate Energy and Utilities Cloud applications with external applications, set up a named credential and an external service.
products:
  - Energy and Utilities
release: "264"
---
# Set Up External Service

To integrate Energy and Utilities Cloud applications with external applications, set up a named credential and an external service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63585e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63585e73 ">To configure external service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63585e73 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. Configure a named credential.
    1. From **Setup**, in the Quick Find box, enter Named Credentials.
    2. Click **New Legacy**.
    3. Enter EUNamed Credential for the label.
    4. Enter your external URL.
2. Set up an external service.
    1. From **Setup**, in the Quick Find box, enter External Services, and select **External Services**.
    2. Click **New External Service**.
    3. Select **From API Specification**.
    4. Enter EUExternal Service. for the external service name.
    5. Choose **Complete Schema** for the service schema option.
    6. Select the **EUNamed Credential** you just created.
    7. Use this [sample YAML schema](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUExternalService_yaml.zip) to create an external service.
    8. Save your changes.