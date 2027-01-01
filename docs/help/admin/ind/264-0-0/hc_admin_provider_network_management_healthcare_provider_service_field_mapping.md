---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c805ce85d9dedd0018680ebb08b402f5be8f42815e9062b217d7ae721a9a4531
title: Healthcare Provider Service_<Suffix>
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_healthcare_provider_service_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_healthcare_provider_service_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3650b4c93ff2e4662e6fc804c4fd3de8193813b40d6d0742123db54cdd5bb083
description: Represents a junction object between a HealthcareService and a HealthcareProvider or HealthcareFacility or HealthcarePractitionerFacility.
products:
  - Health
release: "264"
---
# Healthcare Provider Service\_<Suffix>

Represents a junction object between a HealthcareService and a HealthcareProvider or HealthcareFacility or HealthcarePractitionerFacility.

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
| CareService<Suffix>EffectiveFrom | EffectiveFrom |
| CareService<Suffix>EffectiveTo | EffectiveTo |
| CareService<Suffix>IsActive | IsActive |
| CareService<Suffix>Name | Name |