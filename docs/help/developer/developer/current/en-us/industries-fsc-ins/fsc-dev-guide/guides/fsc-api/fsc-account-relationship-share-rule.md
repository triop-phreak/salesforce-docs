---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6199ec82e6cb99e3ecfb76962a1ca4bf3b1b6663b58f808af7d9c19773f2fa7d
title: AccountRelationhipShareRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-account-relationship-share-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-account-relationship-share-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41fdfcf72bd3fdb78cc2f1f3f3efff637b1a9b8caa98028aa753bbecfba6fe50
products:
  - Financial Services
---

# AccountRelationhipShareRule

Represents the rule that determines which object records are shared, how they are shared, the account relationship type that shares the records, and the level of access granted to the records.

This type extends the [MetadataWithContent](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_metadatawithcontent.htm) metadata type and inherits its `content` and `fullName` fields.

The FSC Insurance permission set in Financial Services Cloud exposes additional values for the accountToCriteriaField and entityType fields on the AccountRelationshipShareRule metadata type.

## accountToCriteriaField

-   **Field Type**: string
-   **Description**: Criteria that must be met for the data to be shared. This field shows these additional values for Insurance for Financial Services Cloud.

    -   `BusinessMilestone.OwnerId`
    -   `BusinessMilestone.PrimaryAccountId`
    -   `Claim.AccountId`
    -   `Claim.OwnerId`
    -   `CustomerProperty.OwnerId`
    -   `CustomerProperty.PrimaryOwnerId`
    -   `InsurancePolicy.NameInsuredId`
    -   `InsurancePolicy.OwnerId`
    -   `PersonLifeEvent.OwnerId`

## entityType

-   **Field Type**: string
-   **Description**: The type of data shared by this rule. This field shows these additional values for Insurance for Financial Services Cloud.

    -   `BusinessMilestone`
    -   `Claim`
    -   `CustomerProperty`
    -   `InsurancePolicy`
    -   `PersonLifeEvent`

**See Also**  


-   [*Metadata API Developer Guide*: AccountRelationshipShareRule](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_accountrelationshipsharerule.htm)

