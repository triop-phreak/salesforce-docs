---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6d66335cea301b3bd2d84657e43eac572da90be8d0c11dcaaf07a8dfb77a3c5
title: Scoping Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_scoping_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ade489b97919f32bc3cb5983565a8309e3358c3c3dfed555f05ac973704206a
description: Scoping rules let you control the records that your users see in list views, reports, and SOQL queries based on criteria that you select. You can set up scoping rules for different users in your Salesforce org so that they can focus on the records that matter to them. Users can switch the set of records they’re seeing as needed.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Scoping Rules

Scoping rules let you control the records that your users see in list views, reports, and SOQL queries based on criteria that you select. You can set up scoping rules for different users in your Salesforce org so that they can focus on the records that matter to them. Users can switch the set of records they’re seeing as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Scoping rules are available for custom objects, accounts, cases, contacts, events, leads, opportunities, and tasks. Any partner, ISV, or customer can test scoping rules using a Developer Edition org. Scoping rules are turned on in Developer editions created after April 2022.

This table shows how scoping rules work with other Salesforce features.

 
| Feature | Description |
| --- | --- |
| List Views | Applied in Lightning Experience if **Filter by scope** is selected |
| Reports | Applied in Lightning Experience if **Filter by scope** is selected |
| SOQL | Applied, unless a scope other than scopingrule is specified |

![Scoping rules diagram about its relationship with other sharing mechanisms.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/sharing_scoping_rules_graphic.png)

## When Do I Use Scoping Rules?

Use scoping rules when you want to let users control the record set that they see in list views, reports, and SOQL. A scoping rule doesn’t restrict users’ access to other records that they sometimes need. Instead, scoping rules let your users focus on one set of records, then change their focus or search to find a record that’s not in the scoped record set when they need to.

For example, you have users who support multiple agencies in your org. Each user is assigned to a specific agency. You can set up scoping rules so that they filter the records that your users see in list views and reports. Users don’t need to spend time looking for the correct records, but they still have access to the other agencies’ records if they need them.

You can also use scoping rules with Flow Builder to set scope according to a choice your user makes. For example, you have users who work on account records that belong to different divisions in your organization. You want to scope the account records that users see by division, giving your users an easy way to switch between different divisions’ record sets. You can set up a flow that your users access using the Lightning Utility Bar to set the scope of records that the user sees in list views and reports.

## How Do Scoping Rules Affect User Access?

Scoping rules are flexible. You can enable and disable them on a query-by-query basis. Plus, they don’t restrict the access that your users have to records. Your users can still open and report on all the records that they can access according to your org’s sharing settings.

## How Do I Configure Scoping Rules?

Create and manage scoping rules by navigating to a supported object in the Object Manager. Or use the RestrictionRule Tooling API object or Metadata API type. For information on restriction rules, see the Restriction Rule Developer Guide.

When creating more than one scoping or restriction rule, configure the rules so that only one active rule applies to a given user. Salesforce doesn’t validate that only one active rule applies for a given user. If you create two active rules, and both rules apply to a given user, only one of the active rules is observed.

After creating rules, you can use a change set or unlocked package to move scoping rules from one org to another.

- **[Create a Scoping Rule](https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_create.htm&release=264.0.0&type=5)**  
    Determine which records your users see by default. When a scoping rule is applied to a user, the data that the user sees in list views and reports is filtered by the criteria you set.
- **[Create a Flow That Applies a Scoping Rule](https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_flow.htm&release=264.0.0&type=5)**  
    You can create a scoping rule and then create a flow that users can run to update their user record. Users can filter records by scope to see only the records they need to focus on.
- **[Scoping Rule Considerations](https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations and limitations in mind while using scoping rules.
- **[Scoping Rule Example Scenarios](https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_examples.htm&release=264.0.0&type=5)**  
    Refer to these sample scoping rules, which fulfill different access requirements.

#### See Also

- [_Metadata API Guide_: RestrictionRule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/meta_restrictionrule.htm)
- [_Tooling API Guide_: RestrictionRule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/tooling_api_objects_restrictionrule.htm)
- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US)