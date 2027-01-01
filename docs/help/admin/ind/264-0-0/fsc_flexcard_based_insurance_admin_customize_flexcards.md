---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd4cba3a9612724ea5b9263ff77d464b0c592edb470236e6cb83e2b904f509e6
title: Customize FlexCard–Based Policy 360 Using FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexcard_based_insurance_admin_customize_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_customize_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8ca2a473a9599774b116d43a22e3bbcf9eb42bb4e1e984930febb40afc71572
description: To show policy information with clickable actions that change based on the information entered, customize the FlexCard components that you want to add to record pages.
products:
  - Financial Services
release: "264"
---
# Customize FlexCard–Based Policy 360 Using FlexCards

To show policy information with clickable actions that change based on the information entered, customize the FlexCard components that you want to add to record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

FlexCard Designer is a declarative tool that you can use to easily build Lightning web components without code. Build a FlexCard by dragging the elements onto the Lightning page canvas. You can create UI components with FlexCards by sourcing the data and showing and organizing the output in a meaningful way.

Clone and customize these FlexCards.

Parent FlexCards:

- InsuranceFSCISEPolicy360\_Salesforce
- InsuranceFSCISEPolicyTypeContainer\_Salesforce
- InsuranceFSCISEPolicyContainer
- InsuranceFSCISEPolicyChild\_Salesforce

Child FlexCards:

- FlexCards for Consolidated View
    - InsuranceFSCISEConsolidatedViewContainer\_Salesforce
    - InsuranceFSCISEConsolidatedViewChild\_Salesforce
- FlexCards for Policy Versions
    - InsuranceFSCISEPolicyVersionsContainer
    - InsuranceFSCISEPolicyVersionsChild
- FlexCards for Policy Transactions
    - InsuranceFSCISEPolicyTransactionsContainer\_Salesforce
    - InsuranceFSCISEPolicyTransactionsChild\_Salesforce
- FlexCards for Policy Participants
    - InsuranceFSCISEPolicyParticipantsContainer\_Salesforce
    - InsuranceFSCISEPolicyParticipantsChild\_Salesforce
- FlexCards for Insured Items
    - InsuranceFSCISEPolicyInsuredItemsContainer\_Salesforce
    - InsuranceFSCISEPolicyInsuredItemsChild\_Salesforce
- FlexCards for Policy Record Alerts
    - InsuranceFSCISEPolicyRecordAlertContainer
    - InsuranceFSCISEPolicyRecordAlertCard
- FlexCard for Participant Roles
    - InsuranceFSCISEOverviewRoleChild
- FlexCard for Policy Overview
    - InsuranceFSCISEPolicyOverview

To customize a FlexCard:

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniStudio FlexCards**.
3. Select and clone a card.
4. Customize and save the card.
5. Activate the card.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Before you embed a child FlexCard in a parent FlexCard, always activate the child card.

#### See Also

- [FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_24495.htm&type=5&language=en_US)