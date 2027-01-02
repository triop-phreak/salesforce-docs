---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 752e312881e2300a73650e3adf44e97c326d84461acc4ecc5bbd98a1ad971395
title: Bypass Sharing Rules in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-sharing-rules.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-sharing-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4f118301ff531897f7093bb91568e95a80efd75d31e35af236f47b8d88b84b7
products:
  - AppExchange
---

# Bypass Sharing Rules in Apex

Respect profile-based permissions, field-level security, sharing rules, and org-wide defaults in your Apex code.

The Salesforce Platform makes extensive use of data-sharing rules. Each object can have unique permissions that indicate which users and profiles can read, create, edit, and delete records of that object type. These restrictions are enforced when your code uses a standard controller.

However, a custom Apex class or Visualforce page doesn’t intrinsically respect built-in profile permissions, field-level security restrictions, or sharing rules. By default, an Apex class can read and update all data within an org.

In your Apex code, don’t expose sensitive data that is otherwise hidden from users. Respect profile-based permissions, field-level security, sharing rules, and org-wide defaults.

Follow these general rules for correctly enforcing sharing.

-   Declare `with sharing` on all global classes or classes containing `@NamespaceAccessible` methods. Don’t omit a sharing declaration or use `without sharing` on these entrypoints to your solution.
-   For controller classes that aren’t global or marked `@NamespaceAccessible`, either declare the class as `with inherited sharing` or `with sharing`. Don’t omit a sharing declaration or use `without sharing` on these entrypoints to your solution.
-   Declare all classes that directly perform data access operations as `with sharing`. If no class in your solution is marked `without sharing`, then `with inherited sharing` can also be used.

However, there are some notable exceptions. Don’t follow the general rules when:

-   You’re building a site or community and want to deny guest user access to data.
-   You’re accessing custom objects belonging to your namespace with a bespoke security policy. In this case, document the policy as part of your AgentExchange security review submission documents. This exception doesn’t apply to standard objects. The org admin solely owns the security policy for standard objects.

## Apex Example

In this Apex code, the `with sharing` keyword isn’t added to class header. By default, sharing rules aren’t enforced.

```apex
public class maincontroller {
   @AuraEnabled public static String saveJobApplication(String vacId, String userId) {
      ...
   }
}
```

In this Apex code, the `with sharing` keyword is used. Sharing rules are enforced.

```apex
public with sharing class maincontroller {
   @AuraEnabled public static String saveJobApplication(String vacId, String userId) {
       ...
   }
}
```

To learn more about sharing rules enforcement, check out the [Secure Server-Side Development module](https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/) on Trailhead.

