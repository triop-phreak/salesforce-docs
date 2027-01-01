---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49824918a446738b08939161a2b79f96588ec1367804caed8e1b2db1d90db4cd
title: Customize FlexCard–Based Policy 360 by Using Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexcard_based_insurance_admin_customize_ips.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_customize_ips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a49b2ed7781d5fdc0d52ba942e538dfa22ff2f057f0c82c097ac0f8dd3bbb9d
description: Customize integration procedures in OmniStudio.
products:
  - Financial Services
release: "264"
---
# Customize FlexCard–Based Policy 360 by Using Integration Procedures

Customize integration procedures in OmniStudio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

OmniStudio Integration Procedures are declarative, server-side processes that run multiple actions in a single-server call. Integration procedures can read and write data from Salesforce and from external systems by using REST API calls, and can call Apex code.

You can customize these integration procedures:

InsuranceFSCISE\_GetConsolidatedPoliciesCount\_Procedure

Customize the policy consolidation behavior, such as read, count, and merge policies for household and non household accounts.

InsuranceFSCISE\_ReadAccountPolicies\_Procedure

Customize the count of policies and policy filtering options based on the policy status.

InsuranceFSCISE\_ReadAllPoliciesForConsolidatedView\_Procedure

Customize the pagination behavior when you plan to show a consolidated view of all policies.

InsuranceFSCISE\_ReadKPIdetails\_Procedure

Customize the grouping and merging criteria for policies based on the policy status.

InsuranceFSCISE\_ReadPoliciesForHouseholdAccount\_Procedure

Customize the criteria to retrieve policies and assets related to household accounts.

InsuranceFSCISE\_ReadPoliciesForNonHouseholdAccount\_Procedure

Customize the criteria to retrieve policies and assets related to non household accounts.

InsuranceFSCISE\_ReadPoliciesTypesFromAccount\_Procedure

Customize the criteria to show the types of policies that are available for user accounts.

InsuranceFSCISE\_ReadPolicyTransactions\_Procedure

Customize the criteria to search for policy transactions.

To customize an integration procedure:

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniStudio Integration Procedures**.
3. To customize an integration procedure, click the procedure.

#### See Also

- [OmniStudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US)