---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd11065646c48d01ff024c7967f5ca675c80b466a187a5f32bb30fcbc18018d7
title: Loyalty Management Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/perm_invocableactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.perm_invocableactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91dd029288b117c71d2e834577a9df67306bc52b4b2aa7b160fa236ff160f8e0
description: You can specify the base-level access that’s required for using invocable actions in Loyalty Management.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Management Invocable Actions

You can specify the base-level access that’s required for using invocable actions in Loyalty Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

## Adjust Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyMemberCurrency | Yes | No | Yes |
| LoyaltyProgramCurrency | Yes | No | No |
| LoyaltyLedger | No | Yes | No |
| TransactionJournal | Yes | Yes | No |
| JournalType | Yes | No | No |
| LoyaltyProgramMember | Yes | No | \- |

## Assign Member Tier Benefits

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyTier | Yes | No | No |
| LoyaltyTierGroup | Yes | No | No |
| LoyaltyMemberTier | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |
| BenefitType | Yes | No | No |
| Benefit | Yes | No | No |
| MemberBenefit | Yes | Yes | Yes |
| BenefitAction | Yes | No | No |
| LoyaltyProgramMember | Yes | No | No |
| LoyaltyTierBenefit | Yes | No | No |

## Cancel Accrual

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyLedger | Yes | Yes | No |
| TransactionJournal | Yes | Yes | Yes |
| LoyaltyMemberCurrency | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |
| JournalType | Yes | No | No |

## Cancel Redemption

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| TransactionJournal | Yes | Yes | Yes |
| JournalType | Yes | No | No |
| JournalSubType | Yes | No | No |
| LoyaltyLedger | Yes | Yes | No |
| LoyaltyProgramCurrency | Yes | No | No |
| LoyaltyProgram | Yes | No | No |

## Change Tier

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyTier | Yes | No | No |
| LoyaltyTierGroup | Yes | No | No |
| LoyaltyMemberTier | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |

## ChangeMemberTier

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyTier | Yes | No | No |
| LoyaltyTierGroup | Yes | No | No |
| LoyaltyMemberTier | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |

## Credit Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyProgramCurrency | Yes | No | No |
| LoyaltyMemberCurrency | Yes | No | No |
| LoyaltyLedger | No | Yes | No |
| TransactionJournal | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |
| JournalType | Yes | No | No |

## Get Member Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyMemberCurrency | Yes | No | No |
| LoyaltyProgram | Yes | No | No |
| LoyaltyProgramMember | Yes | No | No |
| LoyaltyProgramMemberCurrency | Yes | No | No |
| LoyaltyTier | Yes | No | No |

## Get Member Tier

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyMemberTier | Yes | No | No |
| LoyaltyProgram | Yes | No | No |
| LoyaltyProgramMember | Yes | No | No |

## Process Member Benefit Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| MemberBenefit | Yes | No | Yes |
| BenefitType | Yes | No | No |
| Benefit | Yes | No | No |
| BenefitAction | Yes | No | No |

## Debit Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyMemberCurrency | Yes | No | Yes |
| LoyaltyLedger | No | Yes | No |
| TransactionJournal | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |
| JournalType | Yes | No | No |
| LoyaltyProgramCurrency | Yes | No | No |

## Issue Voucher

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Voucher | No | Yes | No |
| VoucherDefinition | Yes | No | No |
| LoyaltyProgram | Yes | No | No |
| LoyaltyProgramMember | Yes | No | No |
| Product2 | Yes | No | No |
| ProductCategory | Yes | No | No |

## Reinstate Points

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| LoyaltyProgramCurrency | Yes | No | No |
| LoyaltyMemberCurrency | Yes | No | No |
| LoyaltyLedger | No | Yes | No |
| TransactionJournal | Yes | No | Yes |
| LoyaltyProgram | Yes | No | No |
| JournalType | Yes | No | No |
| LoyaltyPgmCurrencyExtPrd | Yes | No | No |