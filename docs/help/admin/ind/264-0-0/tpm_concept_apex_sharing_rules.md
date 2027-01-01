---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e20de1e8ecef172bf1870a2e4d2ac26e50ed938a37ee74989d3bf055e7c6896
title: Apex Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_apex_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_apex_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b00100da5010dbf02161ec9895073659f9011af52be5600a030c6cd8905a2178
description: The system uses core APEX sharing rules to determine the promotions that are accessible by a user.
products:
  - Consumer Goods
release: "264"
---
# Apex Sharing Rules

The system uses core APEX sharing rules to determine the promotions that are accessible by a user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

These are the rules:

- Access to at least one category of a promotion
- Access to all categories of a promotion

These sharing rules are implemented when an Account Manager, Account Set Manager, Product Manager, or a Promotion Product Share is created, updated, or deleted. When any of these conditions is met, the system triggers the account sharing rules on the objects with triggers and APEX classes to determine the promotions that the user can access.

**Triggers and Classes**

The system installs the triggers and classes supporting the promotion sharing feature as part of the promotion sharing add-on when you deploy the metadata. These triggers implement the sharing rules on the Account Manager, Account Set Manager, Promotion Product Share, and Product Category Share objects:

- AccountSetManagerTrigger.trigger
- PrmSharingAccountManagerTrigger.trigger
- ProductCategoryShareTrigger.trigger
- PromotionProductSharePrmSharingTrigger.trigger
- PromotionShareTrigger.trigger

These classes perform the mandatory validations to share records and provide the promotions that can be shared with the users:

- PromotionShareHandler.cls
- PromotionSharehelper.cls

#### See Also

- [Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)
- [Apex Code Overview](https://help.salesforce.com/s/articleView?id=platform.code_about.htm&type=5&language=en_US)