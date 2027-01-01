---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4671594462d5a3594611c2694017fbe594ea0d60e0d1908a50f8de43ddad7e6f
title: Get Your Org Ready for Customer Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_setup_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_setup_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fc48d32620f799eb9a2e5f3f5cff89d4779398443d35022bb5150e64ce912e1
description: Complete tasks that impact your entire org before you install the Life Sciences Cloud for Customer Engagement managed package. After you install the managed package, complete more tasks that impact your entire org.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Customer Engagement

Complete tasks that impact your entire org before you install the Life Sciences Cloud for Customer Engagement managed package. After you install the managed package, complete more tasks that impact your entire org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Important Notes

Install the managed package in a new, blank org unless you've thoroughly evaluated the impact in an existing org with pre-existing configurations.

Do not disable prerequisite settings via metadata APIs after installation, as this will cause future package upgrades to fail.

## Key Terms

Learn about these terms before you start the setup process.

 
| Term | DESCRIPTION |
| --- | --- |
| Admin Console | A page within the Life Sciences Commercial app where administrators configure Customer Engagement features and settings. |
| Life Sciences Commercial App | An application that appears in the App Launcher after you install the Life Sciences Cloud for Customer Engagement managed package. |
| Managed Package | A pre-built application distributed by Salesforce that you can install in your org. It includes objects, fields, and functionality that Salesforce upgrades automatically. |
| Metadata Cache | A mobile app feature that syncs your Salesforce configuration (such as page layouts and tabs) to the mobile device. If you don't generate the metadata cache, mobile users won't see your customizations. |
| Person Accounts (HCPs) | Salesforce records that combine Account and Contact information into a single record. Life Sciences uses person accounts to represent individual healthcare professionals such as doctors, nurses, and other individual healthcare providers. |
| Territory Model | A hierarchical structure that defines sales territories and assigns users to them. A territory model is necessary for meaningful mobile access in Customer Engagement. |

- **[Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5)**  
    Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.
- **[Install the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_install_managed_package.htm&release=264.0.0&type=5)**  
    Install the Life Sciences Cloud for Customer Engagement managed package in your Salesforce org before you set up Life Sciences Customer Engagement features. The package contains the Life Sciences Commercial app, which includes an Admin Console from where you can configure Customer Engagement features in one place.
- **[Set Up Customer Engagement with Salesforce Go Solution](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_setup_salesforce_go_solution.htm&release=264.0.0&type=5)**  
    Salesforce Go provides a seamless, automated configuration process to accelerate your Customer Engagement setup. Instead of navigating through disparate manual steps, you can install the metadata, enable core features, and deploy sample data from a single interface.
- **[Get Your Org Ready for Your Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready_users.htm&release=264.0.0&type=5)**  
    Now that you've installed the Customer Engagement managed package, get your org ready for users by creating custom profiles, adding users and assigning permission sets. Then,create account and person account page layouts and record types for healthcare organizations and professionals, add tabs to the Life Sciences Commercial app, and support access to Customer Engagement features by creating object sharing rules for Life Science Metadata Categories and Life Science Metadata Records.
- **[Supported Languages in Life Sciences Cloud for Customer Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_supported_languages.htm&release=264.0.0&type=5)**  
    On both the desktop site and the iPad, Life Sciences Cloud for Customer Engagement provides beta localization for languages that either support both the UI and objects, the end-user UI only. For fully supported languages, Life Sciences Cloud features and user interface (UI) text appear in the selected language. End-user languages allow individual users to select a language other than their company’s default language for end-user facing UI.