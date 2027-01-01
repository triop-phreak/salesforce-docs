---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9997e0cc5f83dec7a20c376ce1e10a9926c496540de384eedacb02886750f5d7
title: Loyalty Management User Interface Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/perm_uiactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.perm_uiactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f9950153ed86667a88dffb84305888b25ad648be93befe286a6e143edda12e9
description: You can specify the base-level access that’s required for using user interface actions in Loyalty Management.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Management User Interface Actions

You can specify the base-level access that’s required for using user interface actions in Loyalty Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Ensure field-level security is enabled for the profile performing the action.

## Associate Network

    
| Object | Read | Create | Update | Delete |
| --- | --- | --- | --- | --- |
| NetworkReferencedObject | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| LoyaltyProgram | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- | \- |
| Network | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- | \- |

## Adjust Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyMemberCurrency | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| LoyaltyProgramCurrency | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyLedger | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |
| TransactionJournal | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |
| JournalType | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyProgramMember | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## Add Benefits

    
| Object | Read | Create | Update | Delete |
| --- | --- | --- | --- | --- |
| LoyaltyTier | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |   |
| Benefit | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |   |
| LoyaltyTierBenefit | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |   |

## Add Products

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyProgramPartner | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyPartnerProduct | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| Product | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| Product Category | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## Benefits Map Actions

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Benefit | \- | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| BenefitAction | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## Cancel Transaction Journal

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| JournalSubType | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyProgramCurrency | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyLedger | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |
| TransactionJournal | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| LoyaltyMemberCurrency | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |   | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| LoyaltyProgram | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |   |   |
| JournalType | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |   |   |

## Change Tier

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyTierGroup | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyTier | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyMemberTier | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| LoyaltyProgram | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## Issue Voucher

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Voucher | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |
| VoucherDefinition | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyProgram | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyProgramMember | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## List Member Benefits

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| MemberBenefit | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyMemberTier | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyTierBenefit | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| Benefit | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| BenefitType | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## Transaction Journal Adjust Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyMemberCurrency | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| LoyaltyProgramCurrency | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyLedger | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |
| TransactionJournal | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- |
| JournalType | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |
| LoyaltyProgramMember | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | \- |

## Update Voucher Status

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Voucher | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |
| VoucherDefinition | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) | \- | ![access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/checkmark.png) |