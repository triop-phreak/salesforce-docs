---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25d0e8c8f3ffaf31ba443828956012fb7368780d25ae93ea22f121ef8725efac
title: Business License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_business_license_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_business_license_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a497ac5d26915060bef068b1affa6fd69fd58191f40980a228bb2e53e311fa37
description: Represents an authorization issued by a regulatory agency.
products:
  - Health
release: "264"
---
# Business License

Represents an authorization issued by a regulatory agency.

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
| BusinessLicense<Suffix>Identifier | Identifier |
| BusinessLicense<Suffix>IsActive | IsActive |
| BusinessLicense<Suffix>isPrimaryLicense | isPrimaryLicense |
| BusinessLicense<Suffix>IssueDate | IssueDate |
| BusinessLicense<Suffix>Issuer | Issuer |
| BusinessLicense<Suffix>JurisdictionCountry | JurisdictionCountry |
| BusinessLicense<Suffix>JurisdictionOther | JurisdictionOther |
| BusinessLicense<Suffix>JurisdictionState | JurisdictionState |
| BusinessLicense<Suffix>JurisdictionType | JurisdictionType |
| BusinessLicense<Suffix>LicenseClass | LicenseClass |
| BusinessLicense<Suffix>LicenseNumber | LicenseNumber |
| BusinessLicense<Suffix>Name | Name |
| BusinessLicense<Suffix>PeriodEnd | PeriodEnd |
| BusinessLicense<Suffix>PeriodStart | PeriodStart |
| BusinessLicense<Suffix>Status | Status |
| BusinessLicense<Suffix>VerificationStatus | VerificationStatus |
| BusinessLicense<Suffix>VerifiedDate | VerifiedDate |