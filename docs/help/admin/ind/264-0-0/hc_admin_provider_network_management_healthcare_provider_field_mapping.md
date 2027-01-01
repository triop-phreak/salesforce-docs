---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 107a64e2d838d9c32b696c47b62262137e2f0aafa63cdcc047edb104482c542a
title: Healthcare Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_healthcare_provider_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 600c5896151d3830c0137ab3602ccb180faea116d414509c38cc8422f0a97a99
description: Represents business-level details about the provider organization or the practitioner.
products:
  - Health
release: "264"
---
# Healthcare Provider

Represents business-level details about the provider organization or the practitioner.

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
| ProviderEffectiveFrom | EffectiveFrom |
| ProviderEffectiveTo | EffectiveTo |
| ProviderClass | ProviderClass |
| ProviderType | ProviderType |
| ProviderTerminationDate | TerminationDate |