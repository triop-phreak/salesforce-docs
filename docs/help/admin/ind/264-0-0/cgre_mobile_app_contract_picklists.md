---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e097d4fccca8b513a34b5b3bd9f7129b4cd194f72a1a46ff7a44fbdfb0dd2d4c
title: Getting Started with Contract-Driven Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_contract_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_contract_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30af58dc93fbc6dc4013d716b07852eb266cb12395c78b33064753b825f9cb1d
description: Use the standard app contract to populate mobile app picklists instead of maintaining picklist mapping records in Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Getting Started with Contract-Driven Picklists

Use the standard app contract to populate mobile app picklists instead of maintaining picklist mapping records in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9597e51">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9597e51 ">To configure sync object settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9597e51 ">System Administrator or Customizer</td>

        </tr>
      </tbody>
    </table>

Domain specifications are preconfigured in the Winter ’27 contracts shipped with the out-of-the-box solution. To pilot this feature, make one configuration change in your org.

- **[Deploy and Test on a Fresh Device Setup](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_contract_picklists_device_setup.htm&release=264.0.0&type=5)**  
    Verify contract-driven dropdown values after a fresh app installation or device reinitialization.
- **[Review Domain Types Configured in the Domains.xml Contract](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_domain_types.htm&release=264.0.0&type=5)**  
    Review the XML domain structures available for contract-driven mobile picklists.