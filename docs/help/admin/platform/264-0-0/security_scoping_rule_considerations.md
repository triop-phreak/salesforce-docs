---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 450327b36f6f20a4e50e7c4ccc7eae56a7522e481afb54032778a4b68c2784bb
title: Scoping Rule Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_scoping_rule_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0043158d5af6d5d5d34bf94c41c86ee6b3d446b906f946a0d8d8bfbdd12b2b
description: Keep these considerations and limitations in mind while using scoping rules.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Scoping Rule Considerations

Keep these considerations and limitations in mind while using scoping rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Creating Scoping Rules

Your edition affects how many active rules you can have.

- Create up to two active scoping rules per object in Developer editions and up to five active scoping rules per object in Performance and Unlimited editions.
- Create only one scoping or restriction rule per object per user. For a given object, only one scoping or restriction rule’s user criteria field must evaluate to `true` for a given user.
- In reports that contain data for multiple objects, all relevant scoping rules are applied when **Filter by scope** is selected. For example, if you have a report on opportunities with added account fields, both the opportunity and account scoping rules are considered when filtering the records.
- Creating a scoping rule for an object impacts only that object and doesn’t affect child objects.
- When you reference the Owner field, you must specify the object type in your syntax. For example, the Owner field on an Event object can contain a user or a queue, but queues aren’t supported in scoping rules. So it’s necessary to specify Owner:User in the record criteria syntax when the criteria allows only users.
- You can reference another object’s field using dot notation in the record criteria field. You can use only one “dot” (one lookup level from the target entity). For example, `Owner.UserRoleId`.
- In the rule’s record criteria, you can’t reference fields on the object’s parent. For example, if you’re creating a rule for the Task object, the record criteria can’t reference a field on the parent Activity object.
- These data types are supported in the record and user criteria fields.
    
    - boolean
    - date (yyyy-MM-dd)
    - dateTime (yyyy-MM-dd HH:mm:ss)
    - double
    - int
    - reference
    - string
    - time
    - single picklist
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Comma-separated ID or string values are supported in the Record Criteria field.
- Including a null or blank value in record criteria isn't supported and can result in unexpected behavior.
- Don't create rules on Event.IsGroupEvent, which indicates whether the event has invitees.
- Scoping rules on Open Activity or Activity History related lists aren't supported. Instead use the Activity Timeline or create a rule on the Task or Event object that uses fields available in the OpenActivity or ActivityHistory object.
- For list views and reports, you can apply the scope through Metadata API (using the `filterScope` field on the ListView type and the `scope` field on the Report type “scope”).
- Unless you use SOQL, scoping rules support only the EQUALS operator. The AND and OR operators aren’t supported.
- If you include an ID in your record or user criteria field that’s specific to your Salesforce org (such as a role, record type, or profile ID), you must modify the ID in the target org if it’s different from the org where the scoping rule was originally created. Keep this consideration in mind when deploying rules between sandboxes or to a production org.

## Using SOQL in Scoping Rules

- You can use a SOQL operator in record criteria only when creating scoping rules via the API.
- When using the SOQL operator in the record criteria, the SELECT statement, including nested SELECT statements, must include USING SCOPE EVERYTHING. USING SCOPE EVERYTHING is the only valid scope clause syntax for scoping rules.
- The SOQL operator doesn't support $User syntax except for $User.Id. Dynamic queries within the SOQL operator aren't supported, including on other user object fields.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

Supported SOQL Syntax

`` `SOQL(Id, SELECT Account.id FROM AccountAdvisors USING SCOPE EVERYTHING WHERE userid = $User.Id)` ``

Unsupported SOQL Syntax

`` `SOQL(Id, SELECT Account.id FROM AccountAdvisors USING SCOPE EVERYTHING WHERE userid = $User.Current_Advisor__c)` ``

- Using the same object as the SOQL Query object and the scoping rule object isn’t supported.
- The left operand in the SOQL type RecordCriteria must query a single ID (primary key) or reference (foreign key) field. See Comparison Operators for a list of valid operators that you can use in the field expression of a `WHERE` clause, which you use in a `SELECT` statement.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example `"recordFilter":"SOQL(OwnerId, Select Id from User USING SCOPE Everything LIMIT 2)"`

The left operand is OwnerId in this example.

- These objects aren't supported in the SOQL operator:
    - ActivityHistory
    - Attachments
    - Event
    - EventAttendee
    - Note
    - OpenActivity
    - Tags (AccountTag, ContactTag, and all other tag objects)
    - Task

## Modifying Scoping Rules

- Deleting custom fields that are referenced in scoping rules results in an error.
- To disable a scoping rule, first delete the list views and reports that have **Filter by scope** selected. After a scoping rule is disabled, the list views and reports aren't functional nor modifiable.
- Scoping rules support custom permissions in the user criteria field. If you delete a custom permission used in a scoping rule, the rule no longer works.
- Scoping rules support custom picklist values in record and user criteria. If you delete a custom picklist value used in a scoping rule, the rule no longer works.

## Accounts, Contacts, and Person Accounts

- Scoping rules don't support IsPersonAccount fields on the account object. When setting a scoping rule, don't use IsPersonAccount fields such as PersonDepartment or PersonLeadSource in record criteria. Find a list of IsPersonAccount fields on the [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) page.
- An error can result if you navigate to a person account detail page from a contacts list view. To navigate to a person account detail page when there's a scoping rule on the account object, use an Accounts list view such as All Accounts.
- In related lists, all associated records that a user can access are visible, regardless of scope, except in the contact role related list. When a scoping rule is applied on the contact object, scope is applied to the [contact role](https://help.salesforce.com/s/articleView?id=sales.sales_core_contact_roles.htm&type=5&language=en_US) related list that appears on account, opportunity, case, and contract records. So it’s possible that users, such as members of a sales team, can see a filtered set of contact roles without knowing that the list is filtered.
- When an org uses duplicate rules to prevent creating duplicate records, scoping rules limit the potential duplicates that are shown, even when **Bypass sharing rules** is turned on. Duplicate records are limited by the scope set in the scoping rule.

## Performance Considerations

- Scoping rules were built to support record access needs in a performant way. Your data volume and architecture are factors in rule performance. Salesforce reserves the right to disable a scoping rule if a rule you create is inefficient or if your data model has so much data that scoping rules cause slowness when applied. To prevent throttling or deactivation, test the scoping rules that you plan to apply in a sandbox environment before enabling them in production.
- To test the performance impact of a rule that uses a SOQL operator, take the SOQL statement and run it in your API client of choice. If it’s fast for a given user, the rule is likely to run efficiently.
- If a rule isn’t performant, isolate the field that’s slowing performance. Work with Salesforce Customer Support to find out if the field can be indexed.

#### See Also

- [_Knowledge Article_: Improve Performance of SOQL Queries using a Custom Index](https://help.salesforce.com/apex/HTViewSolution?urlname=Custom-indexes-for-an-organization-to-help-improve-performance&language=en_US)
- [_SOQL and SOSL Reference_: Comparison Operators](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_comparisonoperators.htm)