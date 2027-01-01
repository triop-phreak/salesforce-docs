---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68d729425afde5a3424cc2f3030caa79920db28013173d4dde1737883d2ec22e
title: Healthcare Provider Specialty_<Suffix>
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_healthcare_provider_specialty_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_specialty_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36a8019773e562a92aa34f406d3696f957aa742732e9fd039f405166b0f53dc4
description: Represents specialties for a practitioner or a provider service organization. A provider can have multiple specialties such as anesthesiology and cardiovascular.
products:
  - Health
release: "264"
---
# Healthcare Provider Specialty\_<Suffix>

Represents specialties for a practitioner or a provider service organization. A provider can have multiple specialties such as anesthesiology and cardiovascular.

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
| CareSpeciality<Suffix>EffectiveFrom | EffectiveFrom |
| CareSpeciality<Suffix>EffectiveTo | EffectiveTo |
| CareSpeciality<Suffix>IsActive | IsActive |
| CareSpeciality<Suffix>IsPrimarySpecialty | IsPrimarySpecialty |
| CareSpeciality<Suffix>Name | Name |
| CarerSpecialty<Suffix>ID | SpecialtyId |
| CareService<Suffix>SpecialtyRole | SpecialtyRole |