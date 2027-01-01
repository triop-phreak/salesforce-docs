---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05ee7ce5caf2e3eac2939d885b41a77e2bc59d040eed1a221a65aeb42a0e606
title: AccountManagerOrgUnitBased
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_account_manager_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_account_manager_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6c687ce74cb8ee3a043fb36ca68a14a89c3116a39fc0727f1bd91a8611f5948
description: Manage account managers based on org unit customers and org unit users. By using the org unit customer and org unit user records, the batch adds, modifies, or removes the account managers for an account. When there are changes in the org unit assignments of customers and users, or you change the org unit structure. This batch job makes sure that each account is updated with the correct account managers based on the latest org unit structure. The AccountManagerOrgUnitBased batch saves the administrative effort to update each account manually and you can make org unit changes with a quick turn-around.
products:
  - Consumer Goods
release: "264"
---
# AccountManagerOrgUnitBased

Manage account managers based on org unit customers and org unit users. By using the org unit customer and org unit user records, the batch adds, modifies, or removes the account managers for an account. When there are changes in the org unit assignments of customers and users, or you change the org unit structure. This batch job makes sure that each account is updated with the correct account managers based on the latest org unit structure. The AccountManagerOrgUnitBased batch saves the administrative effort to update each account manually and you can make org unit changes with a quick turn-around.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

Keep these considerations in mind during the batch run.

- The batch runs ad-hoc or can be scheduled periodically and Salesforce runs the batch at the given time interval. If the batch is scheduled, it runs with a batch size in the corresponding batch process configuration record. If no batch process configuration record is found, it runs with the default batch size in the class, which is 200. Batch process configuration records are shipped via static resource CSV files during the org setup.
- The number of customer and user combinations per org unit must be less than 4,800. See [General Limits](https://help.salesforce.com/s/articleView?id=ind.cg_concept_retail_general_limit.htm&release=264.0.0&type=5 "The general limits for Consumer Goods Retail Execution aren’t related to any particular business process, but are required to define the framework.").
- The AccountManagerOrgUnitBased batch job prevents issues such as duplicate user assignments and multiple main managers for a single account by observing and recalculating customer manager records. It checks for overlapping situations such as when the same user is included multiple times in the same period for the same account, and when more than one main manager is assigned in the same period for the same account. In such cases, the batch job makes sure that ‌customer manager records by the batch take precedence over manually created records and deletes the manually created records. Additionally, the most recent managers created by the batch take precedence over those created or calculated previously from another or the same org unit. As a result, the batch deletes some managers to resolve these overlapping issues.

## Batch Job Details

The batch initially retrieves all org units. For each org unit, the batch process

- Retrieves users assigned to org units.
- Retrieves active customers assigned to org units.
- Finds active customer managers with a management type other than Substitution. These managers must be related to the retrieved active customers or to the org units recalculated initially.
- Adds, modifies, or removes customer manager records depending on the recalculation to prevent duplicates.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

Here are the org units, org unit customers, and org unit users for NTO Stores.

Org Units

 
| Name | Sales Org |
| --- | --- |
| California | 0001 |

Customer Org Units

    
| Org Unit | Customer | Active | Valid From | Valid Thru |
| --- | --- | --- | --- | --- |
| California | NTO 201 | Checked | 1/1/2000 | 1/1/2099 |
| California | NTO 202 | Checked | 1/1/2000 | 1/1/2099 |

Org Unit Users

     
| Org Unit | User | Main | Valid From | Valid Thru | Management Type |
| --- | --- | --- | --- | --- | --- |
| California | Chantelle Rep | Checked | 1/1/2024 | 1/1/2024 | Sales |
| California | Lisa Xin | Unchecked | 1/1/2024 | 1/1/2030 | Sales |

The batch creates these customer managers.

Customer Managers

       
| Account | User | Valid From | Valid Thru | Main | Org Unit | Active | Management Type |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NTO 201 | Chantelle Rep | 1/1/2024 | 1/1/2024 | Checked | California | Checked | Sales |
| NTO 201 | Lisa Xin | 1/1/2024 | 1/1/2030 | Unchecked | California | Checked | Sales |
| NTO 202 | Chantelle Rep | 1/1/2024 | 1/1/2024 | Checked | California | Checked | Sales |
| NTO 202 | Lisa Xin | 1/1/2024 | 1/1/2030 | Checked | California | Checked | Sales |

#### See Also

- [Substitution Management](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_substitutionmanagement.htm&type=5&language=en_US)