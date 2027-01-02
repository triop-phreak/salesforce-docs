---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe76e72d708d52a6f979a450daa973a364e5f671d9f88a858bb6581ef32f8ecb
title: Bypass Object-Level and Field-Level Access Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-access-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-access-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ba9cb2a3aa17391b8afe26af763685fcf5586dec6e998999d63c9ca78a3e571
products:
  - AppExchange
---

# Bypass Object-Level and Field-Level Access Settings

Design your solutions to enforce the org’s create, read, update, and delete (CRUD) and field-level security (FLS) settings on standard and custom objects.

On the Salesforce Platform, you can configure CRUD access and FLS on profiles and permission sets. CRUD settings determine which objects a user can access. FLS determines which object fields a user can access. Use CRUD and FLS to restrict access to standard and custom objects and individual fields.

Customers expect that your solution doesn’t violate the settings they have set in their orgs. Design your solutions to enforce the org’s CRUD and FLS settings on standard and custom objects. Also, ensure that your solution gracefully handles situations where a user’s access is restricted.

In certain use cases, it’s acceptable to bypass CRUD and FLS, such as when:

-   Creating Roll-Up summaries or aggregates that don’t directly expose the data.
-   Modifying custom objects or fields, such as logs or system metadata, so that they aren’t directly accessible to the user via CRUD or FLS.
-   Accessing objects from a high-privileged method, a method that non-admin users can’t access.
-   Denying guest user access to underlying objects when your solution is a community or site.
-   Accessing custom objects belonging to your namespace with a bespoke security policy. In this case, document the policy as part of your AgentExchange security review submission.

To learn more about CRUD and FLS enforcement, check out [Secure Server-Side Development module](https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/) on Trailhead. To detect CRUD/FLS violations in your code, consider using a code scanner like Salesforce Code Analyzer’s [Salesforce Graph Engine](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/salesforce-graph-engine.html).

## Apex Example

In this Apex code, the `insert account` data manipulation language (DML) statement runs without checking if the user has create access permission for the Account object. The code doesn’t enforce the org’s access settings.

```apex
public static Account createIndividualModalData(String name, String email, String mobile) {
   RecordType recordType = [Select Id from RecordType where DeveloperName = 'IndustriesIndividual' and SobjectType = Account'];
   Account account = new Account();
   account.Name = name;

   if(recordType != null) account.RecordTypeId = recordType.id;
   insert account;
    ...
}
```

This Apex code is more secure because it enforces the org’s access settings. It calls the `isCreatable()` method before the `insert account` DML statement executes. If `isCreatable()` returns true, the user has create access permission for the Account object and the `insert account` statement executes. Otherwise, an insufficient-access error is reported.

```apex
public static Account createIndividualModalData(String name, String email, String mobile) {
   RecordType recordType = [Select Id from RecordType where DeveloperName = 'IndustriesIndividual' and SobjectType = 'Account'];
   Account account = new Account();
   account.Name = name;

   if(recordType != null) account.RecordTypeId = recordType.id;

   if (Schema.sObjectType.Account.isCreateable()) {
      insert account;
   } else {
      ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR,'Error: Insufficient Access'));
   }
   ...
}
```

