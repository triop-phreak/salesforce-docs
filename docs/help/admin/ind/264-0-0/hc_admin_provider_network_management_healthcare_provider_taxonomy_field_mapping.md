---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17f740bcbda27824e7a5a9b3fd3e0a1ecd4796f3cee75c52e3af02cfa54014c8
title: Healthcare Provider Taxonomy_<Suffix>
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_healthcare_provider_taxonomy_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_taxonomy_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 703574eeb9d2997baa5dce7102b5ada30d3ee54e62ecdb3c15a1969bf16d7864
description: Represents taxonomy or subspecialty codes for a practitioner or facility. A provider or facility can have multiple taxonomies.
products:
  - Health
release: "264"
---
# Healthcare Provider Taxonomy\_<Suffix>

Represents taxonomy or subspecialty codes for a practitioner or facility. A provider or facility can have multiple taxonomies.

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
| CareTaxonomy<Suffix>EffectiveFrom | EffectiveFrom |
| CareTaxonomy<Suffix>EffectiveTo | EffectiveTo |
| CareTaxonomy<Suffix>IsActive | IsActive |
| CareTaxonomy<Suffix>IsPrimarySpecialty | IsPrimaryTaxonomy |
| CareTaxonomy<Suffix>Name | Name |
| CareTaxonomyCode<Suffix> | TaxonomyId |