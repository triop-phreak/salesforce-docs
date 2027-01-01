---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb6bd164dc38b619f84dc5fab45b9f3a765bbc86436ea3ff53d49a93d58177ab
title: Types of Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_license_management_learn_about_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_learn_about_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f64d3eb593e82e272244bddb3630868d551f895c32d8f2117e220311c1164508
description: "License Management helps you configure license evaluations for these types of licenses: state license numbers (SLNs), state distributor licenses (SDLs), and drug enforcement administration (DEA) number. You can create custom validity formulas to control where these indicators are shown and meet your company's specific needs."
products:
  - Life Sciences
release: "264"
---
# Types of Licenses

License Management helps you configure license evaluations for these types of licenses: state license numbers (SLNs), state distributor licenses (SDLs), and drug enforcement administration (DEA) number. You can create custom validity formulas to control where these indicators are shown and meet your company's specific needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Life Sciences Cloud provides standard license validity formulas. With License Management, you can configure flexible custom formulas for validity checks. You can also select where the validity indicators are shown and which profiles can see it.

## State License Numbers (SLNs)

SLNs are medical licenses for US healthcare providers (HCPs) and ensure that the HCPs are authorized to practice medicine and receive or prescribe samples within a specific state. SLNs are typically checked before sales reps disburse samples to them.

## State Distributor Licenses (SDLs)

SDLs are issued to entities or facilities distributing dangerous drugs in certain states. In certain states, entities that distribute dangerous drugs need specific licenses, such as Terminal Distributor of Dangerous Drugs (TDDD) in Ohio.

## Drug Enforcement Administration (DEA) Number

The DEA number is a license number issued by the Drug Enforcement Administration to providers who prescribe controlled substances. DEA numbers are important for compliance and audit purposes, and must be validated when samples include controlled substances.

- **[Define State License Number Validations](https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_state_license_number_validations.htm&release=264.0.0&type=5)**  
    Check the medical license issued to an HCP to practice within a US state by configuring state license number validations (SLNs). This configuration lets sales reps check a healthcare provider's license validity before sharing product samples.
- **[Define State Distributor License Validations](https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_state_distributor_license_validations.htm&release=264.0.0&type=5)**  
    To help sales reps comply with regulatory standards while distributing samples, create state distributor license (SDL) validations. This configuration ensures that the person or the facility that distributes high-risk products, such as those categorized as dangerous drugs, has the necessary license to do so.
- **[Define Drug Enforcement Administration License Validations](https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_drug_enforcement_license_validation.htm&release=264.0.0&type=5)**  
    Help your org comply with federal rules by configuring Drug Enforcement Administration (DEA)-issued identifiers for HCPs who prescribe, dispense, and administer controlled substances. Your sales reps can confirm an HCP's license before providing samples. The DEA number ensures thorough regulation, tracking, and audit of controlled substances.