---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09a0b8dd054a072186cc6f8a7de332ef8ddcd66d64f0fd9c752e00e3e6f946f0
title: Customize FlexCard-Based Claim 360 by Using Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_flexcardbased_claim_360_by_using_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_flexcardbased_claim_360_by_using_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac7577a967a6c857532336f5836003c2d87746a9183c06066a66ddac0fb5c71b
description: Customize integration procedures in OmniStudio.
products:
  - Insurance
release: "264"
---
# Customize FlexCard-Based Claim 360 by Using Integration Procedures

Customize integration procedures in OmniStudio.

OmniStudio Integration Procedures are declarative, server-side processes that run multiple actions in a single-server call. Integration procedures can read and write data from Salesforce and external systems using REST API calls and call Apex code.

You can customize these integration procedures:

- InsuranceFSCISE\_GetConsolidatedClaimsCount\_Procedure
    
    - Customize the claim consolidation behavior, such as read, count, and merge claims for household and non-household accounts.
- InsuranceFSCISE\_ReadAccountClaims\_Procedure
    
    - Customize the claim count and claim filtering options based on the claim status.
- InsuranceFSCISE\_ReadAllClaimsForConsolidatedView\_Procedure
    
    - Customize the pagination behavior when you plan to show a consolidated view of all claims.
- InsuranceFSCISE\_ReadClaimKPIdetails\_Procedure
    
    - Customize the grouping and merging criteria for claims based on the claim status.
- InsuranceFSCISE\_ReadClaimsForHouseholdAccount\_Procedure
    
    - Customize the criteria to retrieve claims and assets related to household accounts.
- InsuranceFSCISE\_ReadClaimsForNonHouseholdAccount\_Procedure
    
    - Customize the criteria to retrieve claims and assets related to non-household accounts.
- InsuranceFSCISE\_ReadClaimsTypesFromAccount\_Procedure
    
    - Customize the criteria to show the types of claims that are available for user accounts.
- InsuranceFSCISE\_ReadRecordAlertsDismiss\_Procedure
    
    - Customize the criteria to dismiss record alerts.
- InsuranceFSCISE\_ReadRecordAlertsSnooze\_Procedure
    
    - Customize the criteria to snooze record alerts.

To customize an integration procedure:

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniStudio Integration Procedures**.
3. To customize an integration procedure, click **Procedure**.

## See Also

[OmniStudio Integration Procedures](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5)