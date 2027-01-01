---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41b05f4e503e61873c91708710da401b43978a9a864064065a8ceb3992049994
title: Customize FlexCard-Based Claim 360 Using FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_flexcardbased_claim_360_using_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_flexcardbased_claim_360_using_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8570815993549241f567bec16629470f7fbffc3cb9e81c44cac77776cac87141
description: To show claim information with clickable actions that change based on the information entered, customize the FlexCard components that you want to add to the record pages.
products:
  - Insurance
release: "264"
---
# Customize FlexCard-Based Claim 360 Using FlexCards

To show claim information with clickable actions that change based on the information entered, customize the FlexCard components that you want to add to the record pages.

FlexCard Designer is a declarative tool that you can use to build Lightning web components easily without code. Build a FlexCard by dragging the elements onto the Lightning page canvas. You can create UI components with FlexCards by sourcing the data and showing and organizing the output in a meaningful way.

Clone and customize these FlexCards:

Parent FlexCards

- InsuranceFSCISEClaim360
- InsuranceFSCISEClaimTypeContainer
- InsuranceFSCISEClaimContainer
- InsuranceFSCISEClaimChild

Child FlexCards

- FlexCards for Consolidated View
    
    - InsuranceFSCISEConsolidatedViewChild
- FlexCards for Claim Overview
    
    - InsuranceFSCISEClamOverview
    - InsuranceFSCISEOverviewClaimFlyout
    - InsuranceFSCISEOverviewClaimOwnerChild
- FlexCards for Claim Record Alerts
    
    - InsuranceFSCISEClaimRecordAlertContainer
    - InsuranceFSCISEClaimRecordAlertCard
- FlexCards for Claim Items
    
    - InsuranceFSCISEClaimItemsContainer
    - InsuranceFSCISEClaimItemsChild
- FlexCards for Claim Participants
    
    - InsuranceFSCISEClaimParticipantsContainer
    - InsuranceFSCISEClaimParticipantsChild
- FlexCards for Claim Coverages
    
    - InsuranceFSCISEClaimCoveragesContainer
    - InsuranceFSCISEClaimCoveragesChild
- FlexCard for Claim Payment Summary
    
    - InsuranceFSCISEClaimPaymentSummaryChild
    - InsuranceFSCISEClaimPaymentSummaryContainer

To customize a FlexCard

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniStudio FlexCards**.
3. Select and clone a card.
4. Customize and save the card.
5. Activate the card.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important Before you embed a child FlexCard in a parent FlexCard, always activate the child card.