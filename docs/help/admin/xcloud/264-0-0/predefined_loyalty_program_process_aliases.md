---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1735b44d4e2af6128896dad76878a413934ebbc839c5d8d38782b4ee14ef6b45
title: Loyalty Program Process Aliases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/predefined_loyalty_program_process_aliases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.predefined_loyalty_program_process_aliases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a82bf206f54e9bb31c8390843b57a9190edc2299129005be6caabafb3bae7af
description: Field aliases correspond to the object fields that are used as variables in loyalty program process rules.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Program Process Aliases

Field aliases correspond to the object fields that are used as variables in loyalty program process rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

Loyalty Management provides a set of preconfigured aliases for certain commonly used attributes from the related associations of a transaction journal.

  
| Field Name | Related Field Names | Alias Name |
| --- | --- | --- |
| Member | TransactionJournal.Member.GroupName | HouseholdName |
| Member | TransactionJournal.Member.Program.Name | Program |
| Member | TransactionJournal.Member.Status | MemberStatus |
| Member | TransactionJournal.Member.MemberType | MemberType |
| Member Account | Member.MembershipNumber | MemberNumber |
| Member Account | Member.Account.Name | BusinessAccountName |

  
| Field Name | Related Field Name | Alias Name |
| --- | --- | --- |
| Member.Contact | TransactionJournal.Member.Contact.Birthdate | MemberBirthday |
| Member.Contact | TransactionJournal.Member.Contact.Email | MemberEmail |
| Member.Contact | TransactionJournal.Member.Contact.Home Phone | MemberPhone |
| Member.Contact | TransactionJournal.Member.Contact.Name | MemberName |

  
| Field Name | Related Field Name | Alias Name |
| --- | --- | --- |
| ProgramPartner | TransactionJournal.Partner.AccrualCostperUnit | AccrualCostPerUnit |
| ProgramPartner | TransactionJournal.Partner.Billing Type | BillingType |
| ProgramPartner | TransactionJournal.Partner.Industry | PartnerIndustry |
| ProgramPartner | TransactionJournal.Partner.Name | PartnerName |
| ProgramPartner | TransactionJournal.Partner.PartnerCategory | PartnerCategory |
| Program Partner | TransactionJournal.Partner.PartnershipStartDate | PartnershipStartDate |
| Program Partner | TransactionJournal.Partner.PartnershipEndDate | PartnershipEndDate |
| Program Partner | TransactionJournal.Partner.PartnerStatus | PartnerStatus |
| Program Partner | TransactionJournal.Partner.PartnerType | PartnerType |
| Program Partner | TransactionJournal.Partner.RedemptionCostPerUnit | RedemptionCostPerUnit |
| Program Partner | TransactionJournal.Partner.Credited Points | CreditedPoints |
| Program Partner | TransactionJournal.Partner.DebitedPoints | DebitedPoints |
| Program Partner | TransactionJournal.Partner.PointsBalance | PartnersPointsBalance |
| Program Partner | TransactionJournal.Partner.PostpaidBillAmount | PostpaidBillAmount |
| Program Partner | TransactionJournal.Partner.PurchasedPoints | PurchasedPoints |

  
| Field Name | Related Field Name | Alias Name |
| --- | --- | --- |
| LoyaltyProgram | TransactionJournal.LoyaltyProgram.Escrow Period | Escrow Period |
| Product | TransactionJournal.LoyaltyProgram.Name | ProductName |
| Product | TransactionJournal.LoyaltyProgram.Product Code | ProductCode |
| Product | TransactionJournal.LoyaltyProgram.Active | isProductActive |
| Product Category | TransactionJournal.ProductCategory.Catalog.Name | CatalogName |

  
| Field Name | Related Field Name | Alias Name |
| --- | --- | --- |
| Order | TransactionJournal.Order.Account Name | OrderAccountName |
| Order | TransactionJournal.Order.BillToContact | OrderBillToContact |
| Order | TransactionJournal.Order.ContractName | OrderContractName |
| Order | TransactionJournal.Order.ContractNumber | OrderContractNumber |
| Order | TransactionJournal.Order.OrderOpportunity | OrderOpportunity |
| Order | TransactionJournal.Order.OrderAmount | OrderAmount |
| Order | TransactionJournal.Order.OrderName | OrderName |
| Order | TransactionJournal.Order.OrderNumber | OrderNumber |
| Order | TransactionJournal.Order.OrderType | OrderType |
| Order | TransactionJournal.Order.OrderStatus | OrderStatus |
| Order Product | TransactionJournal.OrderItem.ListPrice | OrderProductListPrice |
| Order Product | TransactionJournal.OrderItem.Orde ProductNumber | OrderProductItemNumber |
| Order Product | TransactionJournal.OrderItem.TotalPrice | OrderProductTotalPrice |
| Order Product | TransactionJournal.OrderItem.Unit Price | OrderProductUnitPrice |