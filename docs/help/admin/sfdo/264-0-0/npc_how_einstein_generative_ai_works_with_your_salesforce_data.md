---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e7318ea527c49af2480f3c1b898d1975a21a591409b922ef40ead796d668ab5
title: How Einstein Generative AI Works With Your Salesforce Data (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_how_einstein_generative_ai_works_with_your_salesforce_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_how_einstein_generative_ai_works_with_your_salesforce_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65a9a61961d2b7c1a37dfd2ae5f5c37ed01c4d810537e218c5ad8694799cf77b
description: Einstein Generative AI uses data from Salesforce to automatically generate helpful documents.
products:
  - Nonprofit
release: "264"
---
# How Einstein Generative AI Works With Your Salesforce Data (Beta)

Einstein Generative AI uses data from Salesforce to automatically generate helpful documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud or Education Cloud and the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note These Generative AI features are limited to 100 related records. For example, when the Einstein Notes Summary is started from an account record, it can consume up to 100 of the account's related records as grounding data.

Einstein Program and Benefits Summary uses data from the Program and Benefits objects in Salesforce. Blank fields aren’t omitted from response generation and can result in incomplete outputs. For the best results, make sure that data is populated in these fields.

- Benefits object fields
    - BenefitStatus
    - Description
    - IsActive
    - Name
- Program object field: Name

Einstein Notes Summary uses data from the Account, Interaction, and Interaction Summary objects in Salesforce. Blank fields aren’t omitted from response generation and can result in incomplete outputs. For the best results, make sure that data is populated in these fields.

- Interaction object fields
    - Description
    - InteractionType
    - Name
    - StartTime
- Interaction Summary object fields
    - MeetingNotes
    - Name
    - NextSteps
    - Status
- Person Account object field: Name

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

Einstein Board Version of Grant Application uses data from the Individual Application and Application Review objects in Salesforce. Blank fields aren’t omitted from response generation and can result in incomplete outputs. For the best results, make sure that data is populated in these fields.

- Application Review object fields
    - ApplicationRecommendation
    - Comment
    - DueDate
    - Status
    - SubmissionDate
- Funding Opportunity object fields
    - Description
    - Name
- Individual Application object fields
    - Account.Name
    - Account.Type
    - ApplicationName
    - AppliedDate
    - ApprovedDate
    - Category
    - Description
    - FundingRequestPurpose
    - RequestedAmount

Einstein Funding Award Summary uses data from the Funding Award, Funding Award Requirement, Indicator Performance Period, Indicator Results, and Funding Disbursement objects in Salesforce. Blank fields aren’t omitted from response generation and can result in incomplete outputs. For the best results, make sure that data is populated in these fields.

- Funding Award object fields
    - Account.Name
    - Amount
    - DecisionDate
    - EndDate
    - Name
    - StartDate
    - Status
- Funding Award Requirement object fields
    - DueDate
    - Name
    - Status
    - Type
- Funding Disbursement object fields
    - Amount
    - DisbursementDate
    - DisbursementName
    - PaymentMethodType
    - ScheduledDate
    - Status
- Funding Opportunity object fields
    - Description
    - Name
- Indicator Performance Period object fields
    - Description
    - Name
    - TargetProgress
- Indicator Results object fields
    - Description
    - Name
    - ResultValue
    - Type