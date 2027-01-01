---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90b602b45b631059c09a3e6b900b2f219c6ece30902c1944d09cee2efc1c8ae
title: Board Certification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_board_certification_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_board_certification_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11b68ea585e32e6318280a73f44d6d01351efc816669c4313ae3e025c1782f60
description: Represents the practitioner's board certifications such as being board-certified in cardiology and cardiovascular disease.
products:
  - Health
release: "264"
---
# Board Certification

Represents the practitioner's board certifications such as being board-certified in cardiology and cardiovascular disease.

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
| BoardCertificationName | BoardName |
| BoardCertificationType | CertificationType |
| BoardCurrentCertificationDate | CurrentCertificationDate |
| BoardCertificationEffectiveFrom | EffectiveFrom |
| BoardCertificationEffectiveTo | EffectiveTo |
| BoardCertificationExpirationDate | ExpirationDate |
| BoardCertificationName | Name |
| BoardCertificationStatus | Status |
| BoardCertificationTerminationDate | TerminationDate |
| BoardCertificationTerminationReason | TerminationReason |