---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ef35c83b004d4405d6b1a913c8dc173811143da78ef116d84bebc536202086
title: Customize FlexCard–Based Policy 360 Using Omnistudio Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexcard_based_insurance_admin_customize_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_customize_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a1bb146a0bf6aa8aa1c726a14147482b4b5fffc2007471225d8ed289c7dd2cd
description: If you want to include policy and claim details from a third-party system, get your developer to create an Apex class that makes the data available to FlexCard-based Policy 360. Then customize the Data Mappers to reference the Apex class.
products:
  - Financial Services
release: "264"
---
# Customize FlexCard–Based Policy 360 Using Omnistudio Data Mappers

If you want to include policy and claim details from a third-party system, get your developer to create an Apex class that makes the data available to FlexCard-based Policy 360. Then customize the Data Mappers to reference the Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can customize these Data Mappers as needed.

- InsuranceFSCISEReadTransactionsByPolicyId
- InsuranceFSCISEReadNonHouseholdTypesForFlyout
- InsuranceFSCISEReadHouseholdKPI
- InsuranceFSCISEReadNonHouseholdKPI
- InsuranceFSCISEReadHouseholdTypesForFlyout
- InsuranceFSCISEReadHouseholdAccPolicySearch
- InsuranceFSCISEGetAccountRecordType
- InsuranceFSCISEReadHouseholdPoliciesByInsuredId
- InsuranceFSCISEReadPoliciesByInsuredId
- InsuranceFSCISEReadParticipantsByPolicyId
- InsuranceFSCISEReadHouseholdType
- InsuranceFSCISEReadNonHouseholdType
- InsuranceFSCISEGetPaginatedPoliciesForHousehold
- InsuranceFSCISEGetPaginatedPoliciesForNonHousehold
- InsuranceFSCISEReadVersionsByPolicyId
- InsuranceFSCISEReadInsuredItemsByPolicyId
- InsuranceFSCISEReadRecordAlertsByPolicyId

To customize a Data Mapper:

1. In the OmniStudio app, from the navigation bar, select OmniStudio Data Mappers.
2. Select the Data Mapper that you want to customize.

#### See Also

- [OmniStudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5&language=en_US)