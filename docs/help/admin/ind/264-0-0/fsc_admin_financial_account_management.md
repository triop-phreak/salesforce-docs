---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a793c07b2e3a30ba5a233c4a10023ac1bbeee115eca27f5374179ae2886b255d
title: Financial Account Management Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_account_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_account_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 771c795f85205070ba62cd703a8171ac7c49a37ba55b042ea331bd6b76986a2e
description: Use Financial Account and related objects without installing the Financial Services Cloud managed package. Gain greater control and flexibility over your data models, enabling seamless integration by using the Financial Account and related standard objects.
products:
  - Financial Services
release: "264"
---
# Financial Account Management Standard Objects

Use Financial Account and related objects without installing the Financial Services Cloud managed package. Gain greater control and flexibility over your data models, enabling seamless integration by using the Financial Account and related standard objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Enable the Financial Account Management Standard Objects setting so that you can access the Financial Account and related standard objects, which help you to model financial accounts and related information for your users.

If you’re currently using objects from the Financial Services Cloud Managed package, then plan your metadata and data migration before you start using the standard Financial Account and its related objects.

- You can model financial accounts and related information by using a set of standard objects, such as Financial Account, Financial Account Party, Financial Account Transaction, and so on. See [How Are Financial Accounts Modeled?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_fin_accounts.htm&type=5&language=en_US)
- You must consider certain points before you start using the Financial Account and related standard objects. See [Considerations for Using Financial Account and Related Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_object_considerations.htm&type=5&language=en_US).

When the Financial Account Management Standard Objects setting is turned on and you have the Financial Services Cloud managed package installed, both standard objects and objects from the managed package are visible in your org. It's important to consistently use either the Financial Services Cloud managed package objects or the standard objects, and avoid mixing both when you set up the financial account and its related features.[Use the API name mapping](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_managed_pkg_to_std_object_mapping.htm&type=5&language=en_US) between the managed package and standard objects to effectively use the objects without any confusion.

Here are the key distinctions between the managed package and the standard data model for Financial Account and related objects.

   
| Type | Managed Package Data Model | Standard Data Model | Link To Resources |
| --- | --- | --- | --- |
| Ownership of a financial account | The ownership of a financial account is determined by two lookup fields, primary owner and joint owner of the financial account object | The ownership of a financial account is determined from the Financial Account Party object. Financial Account Party is a junction object between Account and Financial Account. The role of a customer in the financial account is determined by the role in the Financial Account Party | [Field Mapping for Financial Account Party](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_party_field_mapping.htm&type=5&language=en_US) |
| Balances of financial accounts | Balance details are represented using the fields within the Financial Account object | Balance details are represented using a separate object, Financial Account Balance | [Field Mapping for Financial Account Balance](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_address_field_mapping.htm&type=5&language=en_US) |
| Addresses of financial accounts | Address details are represented using the fields within the Financial Account object | Address details are represented using a separate object, Financial Account Address | [Field Mapping for Financial Account Address](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_address_field_mapping.htm&type=5&language=en_US) |
| Account to Financial Account linking | Determining the primary and secondary financial account owners can be challenging when multiple individuals are associated with a single financial account in the core banking system | Core banking system can create a role for each party in Financial Account Party | [Field Mapping for Financial Account Party](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_party_field_mapping.htm&type=5&language=en_US) |

Here's an example of managed package and standard data model implementation for financial accounts and balances.

## Financial Account - Managed Package Object

       
| Financial Account Number | Record Type | Status | Primary Owner | Joint Owner | Available Balance | Principal Balance | Interest Balance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 123456 | Checking | Active | C1 | C2 | 100 |   |   |
| 567890 | Auto loan | Active | C4 |   |   | 200 | 300 |

## Financial Account - Standard Object

  
| Financial Account Number | Type | Status |
| --- | --- | --- |
| 123456 | Checking | Active |
| 567890 | Auto loan | Active |

## Financial Account Party - Standard Object

  
| Account | Financial Account | Role |
| --- | --- | --- |
| C1 | 123456 | Owner |
| C2 | 123456 | Owner |
| C4 | 567890 | Borrower |

## Financial Account Balance - Standard Object

   
| Financial Account | Balance Type | Balance Value | Balance As Of |
| --- | --- | --- | --- |
| 123456 | Available Balance | 100 | 09/23/2024, 19:05 |
| 123456 | Principal Balance | 200 | 09/20/2024, 10:05 |
| 567890 | Interest Balance | 300 | 09/20/2024, 13:20 |

- **[Enable Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&release=264.0.0&type=5)**  
    To use the Financial Account and related standard objects to model financial accounts and related information, enable the Financial Account Management Standard Objects setting.
- **[Assign Permissions for Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_assign_permissions.htm&release=264.0.0&type=5)**  
    Give users access to the Financial Account and related standard objects by assigning permission sets.
- **[Set Up Access to Financial Services Cloud Standard Objects for Integration Users](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_integration_user_access.htm&release=264.0.0&type=5)**  
    Move data from external systems directly into Financial Account and related Financial Services Cloud objects via API without assigning additional Financial Services Cloud licenses to your integration user. Update the integration user's permission set license to grant the required object permissions.
- **[Enable Financial Account and Related Standard Objects in a Self-Service Portal](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_setup_self_service_portal.htm&release=264.0.0&type=5)**  
    Your Experience Cloud users can launch the Financial Account and related standard objects directly from a self-service portal, such as the Financial Services Client Portal.
- **[Considerations for Using Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_object_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind if you’re currently by using objects from the Financial Services Cloud managed package, and plan to use financial account and related standard objects. Plan ahead to make the transition easier for your user teams, partners, and clients.

#### See Also

- [Financial Services Cloud Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_api_access_and_usage.htm)
- [Data Model Overview](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_diagram.htm&language=en_US)