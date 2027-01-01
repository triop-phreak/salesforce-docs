---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a82c0bc8594c0e8e5592c5193afb907cd42729893cee3d74260e3d75e3547794
title: Protect Your Application from Sharing Violations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-access-control-protect-from-sharing-violations.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-access-control-protect-from-sharing-violations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aedf34e9350367e0be767c0152b3c5c4a1420ff5e56efb498c7fb88e4489323
products:
  - Security
---

# Protect Your Application from Sharing Violations

Enforce sharing rules to prevent inadvertent exposure of sensitive data.

When using Apex, ensure that you don’t inadvertently expose sensitive data. Apex generally runs in system context, which grants it access to all objects and fields without applying object permissions, field-level security, or sharing rules for the current user. Usually, system context provides the correct behavior for operations, such as triggers, that need access to all data in a Salesforce org. However, you can also specify that certain Apex classes must enforce the sharing rules that apply to the current user.

There are three keywords to remember for sharing rules.

-   With sharing: Use this to enforce the current user's sharing rules for a class. Here's sample code.

    ```apex
    public with sharing class ProjectService {
        public static List<Project__c> getProjects() {
            // This query respects sharing rules for Project__c
            return [SELECT Id, Name, Status__c FROM Project__c];
        }
    }
    
    ```

-   Without sharing: Use this to ensure the current user's sharing rules are not enforced for a class. Here's sample code.

    ```apex
    public without sharing class ProjectServiceWithoutSharing {
        public static List<Project__c> getProjects() {
            // This query ignores sharing rules for Project__c
            return [SELECT Id, Name, Status__c FROM Project__c];
        }
    }
    
    ```

-   Inherited sharing: Use this to run an Apex class in the same sharing mode as the class that called it. Inherited sharing clarifies intent and avoids ambiguity that can arise from an omitted sharing declaration, helping ensure privileged Apex code isn't used insecurely.

    ```apex
    public inherited sharing class ProjectServiceInheritedSharing {
        public static List<Project__c> getProjects() {
            // Sharing mode depends on caller context
            return [SELECT Id, Name, Status__c FROM Project__c];
        }
    }
    
    ```


Enforcing the current user's sharing rules can impact the following.

-   SOQL and SOSL queries: Queries can sometimes return fewer rows than they would in system context.
-   Data Manipulation Language (DML) operations: Operations might fail if the current user lacks the necessary permissions. For example, if a user specifies a foreign key value that they don’t have access to.

**note:** The sharing setting refers to the setting of the class where the method is defined and not the setting of the class where the method is called. For instance, if a method in a with sharing class is called by a without sharing class, the method still executes with sharing rules enforced. Class-level security is always necessary.

## General Considerations for Enforcing Sharing Rules

-   Always include a sharing declaration on classes that have database operations.
-   Generally, declare classes as “with sharing” to ensure principle of least privilege.

    -   Some use cases, such as controller classes, that are accessible to a guest user may be exempted.
-   Always make a conscious decision when declaring a class as “inherited sharing” or “without sharing”.

    -   Don’t grant unauthorized access to users in every possible execution flow.
-   Apex triggers can’t have an explicit sharing declaration and run as without sharing. Therefore, hand code over to Handler classes instead of writing code in triggers.

**note:** You can bypass sharing rules in some cases.

-   When building a site or community and deliberately denying guest user access to underlying data.
-   When accessing custom objects belonging to your namespace with a bespoke security policy. This policy must be documented as part of AppExchange security review submissions. This exception doesn't apply to standard objects, where the Salesforce admin solely owns the security policy.

To learn more about sharing rules enforcement, check out the [Secure Server-Side Development module](https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/) on Trailhead. You can also look at [Use the with sharing, without sharing, and inherited sharing Keywords](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm) for more information on sharing rules.

