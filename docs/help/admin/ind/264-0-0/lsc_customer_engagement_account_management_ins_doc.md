---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b1b9f269b076a7bf4d1912d7f3eda177eb5dbe3e983a6852f3c599c09ae1dc9
title: Institution Doctor Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_account_management_ins_doc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39eb04728d8fcb4e4817d6b1ffe71975caea1eb2870ece40a26f89ab0050c9b7
description: In countries like Japan, tracking healthcare professional (HCP) interactions at the healthcare organization (HCO) level is a best practice. Institution Doctor Accounts support this practice by creating accounts that represent each HCP's relationship with a specific institution. Your field reps can capture all activities—visits, inquiries, and insights—in these accounts.
products:
  - Life Sciences
release: "264"
---
# Institution Doctor Accounts

In countries like Japan, tracking healthcare professional (HCP) interactions at the healthcare organization (HCO) level is a best practice. Institution Doctor Accounts support this practice by creating accounts that represent each HCP's relationship with a specific institution. Your field reps can capture all activities—visits, inquiries, and insights—in these accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Considerations for Institution Doctor Accounts

- When you turn off the setting for creating Institution Doctor accounts, you can't create an Institution Doctor account from the search before create component. However, you can still create Institution Doctor accounts by using other options such as from the Accounts tab.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip When you create an Institution Doctor account manually, make sure that you associate it with a Provider Affiliation record. Also, because Institution Doctor accounts are non-person accounts, create Institution Doctor record type only for Account and Healthcare Provider objects.
- You can't search for an Institution Doctor account by using Account Advanced Search, either on the web or on mobile devices.
- We don't validate updates to Institution Doctor accounts on mobile devices.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip Configure page layouts for the Institution Doctor record type to make the restricted fields as read only.
- We don't recommend configuring date change requests for the Institution Doctor record type.
- You can configure quick actions based on your business requirements.

- **[Get Your Org Ready for Institution Doctor Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_org.htm&release=264.0.0&type=5)**  
    Before ​you set up Institution Doctor Accounts in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​
- **[Institution Doctor Accounts Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_setup.htm&release=264.0.0&type=5)**  
    Prepare your org by activating the Institution Doctor Accounts feature, configuring related lists for accounts and HCPs, and customizing the pre-built flows.
- **[Use Institution Doctor Account Feature](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_use.htm&release=264.0.0&type=5)**  
    Record your interactions with HCPs at their associated HCO. Institution Doctor accounts are available both on the web and on mobile devices.