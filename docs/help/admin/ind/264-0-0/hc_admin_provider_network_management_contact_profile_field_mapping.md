---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15abf1655dee197f09bcbcc1e5ef8619e503aeccdbe89bcab4ed7e27a6ceffe0
title: Contact Profile_<Suffix>
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_contact_profile_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_contact_profile_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827dcd767c2e3421cfaf8f73ca69c2735541b7b13250c266b3d0c2a11f72ea96
description: Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on.
products:
  - Health
release: "264"
---
# Contact Profile\_<Suffix>

Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The fields that capture status are mandatory. Mark the fields that are named isActive as **Yes** or **No** to indicate the status.

 
| **Canonical FIELD NAME** | **Equivalent PNM Data Model Field Name** |
| --- | --- |
| ProviderEthnicity | Ethnicity |
| Provider<RaceNumberSuffix>Race | Race |
| ProviderIsFirstGenerationStudent | IsFirstGenerationStudent |
| ProviderWebsite | Website |