---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ce3e22b7c769c9ec5beb2eb584d2a1f8afabaf798f162951bfe47f9a1dbf321a
title: ConnectApi.CdpIdentityResolutionReconciliationSource
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_sourc.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_sourc.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f5dbb7aa8054e176c2e0d541a7860e402dbe0404203cbbdfcb0c8db892b938c
description: Input representation for an identity resolution default reconciliation rule or field-specific rule using the SourceSequence match method.
---
# ConnectApi.CdpIdentityResolutionReconciliationSource

Input representation for an identity resolution default reconciliation rule or field-specific rule using the SourceSequence match method.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| name | String | If the ruleType for a reconciliation rule is SourceSequence, API name of a source Data Lake Object. | Required if ruleType is SourceSequence | 57.0 |

#### See Also

- [ConnectApi.CdpIdentityResolutionReconciliationRule](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_rul.htm "Input representation for an identity resolution ruleset's default reconciliation rule for an object.")
- [ConnectApi.CdpIdentityResolutionReconciliationFieldRule](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_field_rul.htm "Input representation for an identity resolution ruleset's reconciliation rule for a field.")