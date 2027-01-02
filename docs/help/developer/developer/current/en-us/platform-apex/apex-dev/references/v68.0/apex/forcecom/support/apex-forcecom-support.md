---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a201a4470b3ef4b76cf8d32ef32f6992b24cee5b477f7a2e84bfb5ee81eae6b0
title: Support Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/support/apex-forcecom-support.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73420b8128b67e474226758776039eacfb6310e04fc97191a22d3e85896daa70
products:
  - Salesforce Platform
---

# Support Classes

Support classes allow you to interact with records commonly used by support centers, such as business hours and cases.

## Working with Business Hours

Business hours are used to specify the hours at which your customer support team operates, including multiple business hours in multiple time zones.

This example finds the time one business hour from startTime, returning the Datetime in the local time zone. It gets the default business hours by querying BusinessHours. Also, it calls the `BusinessHours` `add` method.



```apex
// Get the default business hours
BusinessHours bh = [SELECT Id FROM BusinessHours WHERE IsDefault=true WITH USER_MODE];

// Create Datetime on May 28, 2008 at 1:06:08 AM in local timezone.
Datetime startTime = Datetime.newInstance(2008, 5, 28, 1, 6, 8);

// Find the time it will be one business hour from May 28, 2008, 1:06:08 AM using the
// default business hours.  The returned Datetime will be in the local timezone.
Datetime nextTime = BusinessHours.add(bh.id, startTime, 60 * 60 * 1000L);

```

This example finds the time one business hour from startTime, returning the Datetime in GMT:



```apex
// Get the default business hours
BusinessHours bh = [SELECT Id FROM BusinessHours WHERE IsDefault=true WITH USER_MODE];

// Create Datetime on May 28, 2008 at 1:06:08 AM in local timezone.
Datetime startTime = Datetime.newInstance(2008, 5, 28, 1, 6, 8);

// Find the time it will be one business hour from May 28, 2008, 1:06:08 AM using the
// default business hours.  The returned Datetime will be in GMT.
Datetime nextTimeGmt = BusinessHours.addGmt(bh.id, startTime, 60 * 60 * 1000L);

```

The next example finds the difference between startTime and nextTime:



```apex
// Get the default business hours
BusinessHours bh = [select id from businesshours where IsDefault=true WITH USER_MODE];

// Create Datetime on May 28, 2008 at 1:06:08 AM in local timezone.
Datetime startTime = Datetime.newInstance(2008, 5, 28, 1, 6, 8);

// Create Datetime on May 28, 2008 at 4:06:08 PM in local timezone.
Datetime endTime = Datetime.newInstance(2008, 5, 28, 16, 6, 8);

// Find the number of business hours milliseconds between startTime and endTime as
// defined by the default business hours.  Will return a negative value if endTime is
// before startTime, 0 if equal, positive value otherwise.
Long diff = BusinessHours.diff(bh.id, startTime, endTime);

```

## Working with Cases

Incoming and outgoing email messages can be associated with their corresponding cases using the `Cases` class `getCaseIdFromEmailThreadId` method. This method is used with Email-to-Case, which is an automated process that turns emails received from customers into customer service cases.

The following example uses an email thread ID to retrieve the related case ID.



```apex
public with sharing class GetCaseIdController {

   public static void getCaseIdSample() {
        // Get email thread ID
        String emailThreadId = '_00Dxx1gEW._500xxYktg';
        // Call Apex method to retrieve case ID from email thread ID
        ID caseId = Cases.getCaseIdFromEmailThreadId(emailThreadId);

    }
}
```

**See Also**

- [_Apex Reference Guide_: BusinessHours Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_businesshours.htm)
- [_Apex Reference Guide_: Cases Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_system_cases.htm)
