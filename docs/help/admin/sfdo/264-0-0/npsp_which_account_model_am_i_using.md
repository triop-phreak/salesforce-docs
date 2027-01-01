---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcfd4d2ce9c58e03fee55c0ca0fe60875a66673347c4ae62ab4ddf4dd66033c2
title: Which Account Model Am I Using?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_which_account_model_am_i_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_account_model_am_i_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d3ed49a7c938220aaead5577bb9f529c8a8ada349ba1b890134909440a324bc
description: This article explains how to identify your Account Model, and which fields to analyze when troubleshooting Household Account record issues.
products:
  - Nonprofit
release: "264"
---
# Which Account Model Am I Using?

This article explains how to identify your Account Model, and which fields to analyze when troubleshooting Household Account record issues.

- **[Identify Your Account Model](https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_account_model_am_i_using.htm&release=264.0.0&type=5)**  
    Open NPSP Settings to learn what account model you're using.
- **[Troubleshoot Account Model Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_account_model_am_i_using.htm&release=264.0.0&type=5)**  
    When you change the account model in NPSP Settings, you determine the Account Model for new Accounts going forward. Existing Accounts created using a different Account Model aren't automatically updated. If your org updated the Account Model but did not convert the existing Accounts, troubleshoot and update the Account Record Type, \_SYSTEM:AccountType, and \_SYSTEM:IsIndividual fields on individual Account records

## Identify Your Account Model

Open NPSP Settings to learn what account model you're using.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. In NPSP Settings, click **People** | **Account Model**. Your Account Model is shown in the Account Model field.
    
    ![People - Account Model page showing the Account Model field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/which_acct_model_settings_acct_model_field2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Changing the Account Model in NPSP Settings does not update existing Accounts. It only sets the Account Model for Account records created from that point forward. See [Change My Account Model](https://help.salesforce.com/s/articleView?id=sfdo.npsp_change_my_account_model.htm&release=264.0.0&type=5 "The default account model for Nonprofit Success Pack is the Household Account model, which is the account model we strongly recommend. Only experienced Salesforce Administrators should consider changing an organization's account model.") for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you're on an earlier version of Nonprofit Success Pack, such as Nonprofit Starter Pack, look for your Account Model on the Contacts Settings tab.

## Troubleshoot Account Model Fields

When you change the account model in NPSP Settings, you determine the Account Model for new Accounts going forward. Existing Accounts created using a different Account Model aren't automatically updated. If your org updated the Account Model but did not convert the existing Accounts, troubleshoot and update the Account Record Type, \_SYSTEM:AccountType, and \_SYSTEM:IsIndividual fields on individual Account records

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you don't see these fields on your Account record page, add them to the Account page layout. After you finish troubleshooting, we recommend removing them from the page layout. For more information on adjusting page layouts, see [Configure Page Layouts](https://help.salesforce.com/s/articleview?id=sfdo.sfdo_edit_page_layouts.htm).

### Account Record Type

If your Account Model is set to Household Account, the Household Account Record Type tells NPSP which record type to use when automatically creating Household Accounts:

![Household Account Record Type field with the value of Household Account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/which_acct_model_hh_acct_rt.png)

In this example, when you're troubleshooting any Household Account, you should see "Household Account" listed as the record type. If you see a different record type, update the record type accordingly.

### \_SYSTEM:AccountType

\_SYSTEM:AccountType should match your organization's Account model:

If the value of the \_SYSTEM:AccountType field doesn't match the Account Model for your organization, update the field accordingly.

 
| For this Account Model: | \_SYSTEM:AccountType should be: |
| --- | --- |
| Household Account Model | Household Account |
| One-to-One Individual Model | One-to-One Individual |
| Individual Bucket Model | Individual Bucket |

### \_SYSTEM: IsIndividual

This field should be selected on all Household Account records, regardless of your Account model. If you have a Household Account where this field is not selected, edit the record to select the field.