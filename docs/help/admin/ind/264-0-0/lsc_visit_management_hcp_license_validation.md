---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a8a5983335bdc8e943643b963b816470fca73bfac5fc469490847117bfba43
title: HCP License Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_hcp_license_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_hcp_license_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26461038f07836c9a951ea1e518a45aaf1d8b9aafd0f4f444fb808db3f4c9928
description: Ensure healthcare professionals (HCPs) have valid licenses before they receive hand-carried samples or request shipments.
products:
  - Life Sciences
release: "264"
---
# HCP License Validation

Ensure healthcare professionals (HCPs) have valid licenses before they receive hand-carried samples or request shipments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: Lightning Experience</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

License validation is a compliance feature that verifies an HCP's state, DEA, or state distributor license against a visit location or shipping address. This feature helps your organization enforce regulatory requirements for sample drops and Direct to Practitioner shipments. It supports state licenses, DEA licenses for controlled substances, and State Distributor Licenses (SDLs).

## License Indicators

When validation is enabled, license validity icons provide immediate feedback on the Visit Engagement page.

- Green Check: The license is valid.
- Red X: The license is invalid, expired, or missing.

Icons appear below these fields.

- The Place (Address) field in the Visit Information section for sample drops
- The Shipping Address field in the Direct to Practitioner section for shipment requests

## Validation Formula

If a validation formula is specified for the license in License Managementn the Admin Console that formula is used to evaluate validity. Otherwise, the IsLicenseValidated field uses this default formula.

```
AND(!ISBLANK(LicenseNumber), PeriodEnd > NOW(), IF(OR(ISPICKVAL(ComplianceScope, 'Address'), ISPICKVAL(ComplianceScope, 'StateDistributorLicense')), AND(!ISNULL(ContactPointAddressId), ContactPointAddress.IsActive = true), IF(ISPICKVAL(ComplianceScope, 'JurisdictionState'), true, false)))
```

- **[Configure HCP State License Validation](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_hcp_state_license_valid.htm&release=264.0.0&type=5)**  
    Configure state license validation to verify that healthcare professionals (HCP) have a valid license to receive samples in a specific state.
- **[Configure DEA License Validation](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_dea_license_valid.htm&release=264.0.0&type=5)**  
    Configure Drug Enforcement Administration (DEA) license validation to verify that healthcare professionals can compliantly receive controlled substances.
- **[Configure State Distributor License Validation](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_state_distributor_license_valid.htm&release=264.0.0&type=5)**  
    Configure SDL validation to verify that healthcare professionals can receive samples categorized as dangerous drugs, such as Terminal Distributor of Dangerous Drugs (TDDD).