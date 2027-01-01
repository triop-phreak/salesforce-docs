---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb8a4057e6ff0a3b919feefac7b531c87eccc078ee5560ecb1393a2381d584a7
title: Set Up MuleSoft Integration and Create a Named Credential for the Reset PIN Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_reset_pin_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_reset_pin_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a427b181e3e04b0b9486e1531be1dc55b198da9032ffa3d73eff764cb10c4bf1
description: Enable MuleSoft Integration to connect your external banking system to Salesforce and create a named credential for the Reset PIN service process. Securely retrieve real-time financial account information from your external card management system.
products:
  - Financial Services
release: "264"
---
# Set Up MuleSoft Integration and Create a Named Credential for the Reset PIN Service

Enable MuleSoft Integration to connect your external banking system to Salesforce and create a named credential for the Reset PIN service process. Securely retrieve real-time financial account information from your external card management system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d245400e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d245400e57 ">To turn on MuleSoft Integration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d245400e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

[Get Started with Financial Services Integrations](https://developer.salesforce.com/docs/industries/fsc/guide/get-started.html) by connecting Salesforce with external banking systems by using MuleSoft integration apps.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Set Up MuleSoft for Integration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_mulesoft_integration.htm&type=5&language=en_US)
- [Salesforce Help: FSC Integrations API](https://developer.salesforce.com/docs/industries/fsc/guide/fsc-integrations.html)