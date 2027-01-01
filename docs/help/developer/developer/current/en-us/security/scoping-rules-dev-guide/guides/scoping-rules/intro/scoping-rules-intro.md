---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a4da710a7df9d12090724dc094b32db1bfc037e7dffec537eabb59f4cc2de8e
title: Scoping Rules Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/scoping-rules-dev-guide/guides/scoping-rules/intro/scoping-rules-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a9efcd8f37cbdc8dc4facb4d65b2e32cea1f8cce62dc8d4ccfc12e668cafc99
products:
  - Security
---

# Scoping Rules Overview

Scoping rules let you control the records that your users see based on criteria that you select. Scoping rules don’t restrict the record access that your users already have. Your users can still open and report on all records that they have access to per your org’s sharing settings. You can set up scoping rules for different users in your Salesforce org so that they can focus on the records that matter to them. Scoping rules are available for custom objects and the account, case, contact, event, lead, opportunity, and task standard objects. Create, edit, or delete scoping rules using the Tooling or Metadata API, or in Salesforce Setup.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Performance**,**Unlimited**, and **Developer** editions.|

You can provide feedback and suggestions for scoping rules in [Scoping Rules](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000GzylSAC?tab=discussion) group in the Trailblazer Community.

![Scoping rules diagram about its relationship with other sharing mechanisms.](https://developer.salesforce.com/media/scoping-rules-dev-guide/sharing_scoping_rules_graphic.png)

## When Do I Use Scoping Rules?

Use scoping rules when you want to let users control the record set that they see. A scoping rule doesn’t restrict users’ access to other records that they sometimes need. Instead, scoping rules let your users focus on one set of records, then change their focus or search to find a record that’s not in the scoped record set when they need to.

For example, you have users who support multiple agencies in your org. Each user is assigned to a specific agency. You can set up scoping rules so that they filter the records that your users see in list views and reports. Users don’t have to spend time looking for the correct records, but they still have access to the other agencies’ records if they need them.

You can also use scoping rules with Flow Builder to set scope according to a choice your user makes. For example, you have users who work on account records that belong to different divisions in your organization. You want to scope the account records that users see by division, giving your users an easy way to switch between different divisions’ record sets. You can set up a flow that your users access using the Lightning Utility Bar to set the scope of records that the user sees in list views, reports, and other features.

## How Do Scoping Rules Affect User Access?

Scoping rules are flexible. You can enable and disable them on a query-by-query basis. Plus, they don’t restrict the access that your users have to records. Your users can still open and report on all the records that they can access according to your org’s sharing settings.

## Where Are Scoping Rules Applied?

This table shows how scoping rules work with other Salesforce features.

|Feature|Description|
|-------|-----------|
|List Views|Applied in Lightning Experience if **Filter by scope** is selected|
|Reports|Applied in Lightning Experience if **Filter by scope** is selected|
|SOQL|Applied, unless a scope other than _scopingrule_ is specified|

## How Do I Configure Scoping Rules?

Create and manage scoping rules by navigating to a supported object in the Object Manager. Or use the RestrictionRule Tooling API object or RestrictionRule Metadata API type.

**note:** The RestrictionRule API object is also used to manage restriction rules. For information on restriction rules, see the Restriction Rule Developer Guide.

When creating more than one scoping or restriction rule, configure the rules so that only one active rule applies to a given user. Salesforce doesn’t validate that only one active rule applies for a given user. If you create two active rules, and both rules apply to a given user, only one of the active rules is observed.

After creating rules, you can use a change set or unlocked package to move scoping rules from one org to another.

**See Also**  


-   [*Salesforce Help*: Create a Scoping Rule](https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_create.htm&type=5)
-   [Restriction Rule Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/restriction_rules_intro.htm)
-   [*Metadata API Guide*: RestrictionRule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/meta_restrictionrule.htm)
-   [*Tooling API Guide*: RestrictionRule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/tooling_api_objects_restrictionrule.htm)

