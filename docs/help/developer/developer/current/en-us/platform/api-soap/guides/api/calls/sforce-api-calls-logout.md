---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cc11cf07c70743dd33f481b605400463b1af9a5f522ac18f30b4304c75c1a73
title: logout()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-logout.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0cf2a85182a51c4e84ea551f4300a33189c49f90146ba362406cdba9385ff5e
products:
  - Salesforce Platform
---

# `logout()`

Ends the session of the logged-in user.

## Syntax

```java
connection.logout();
```

## Usage

This call ends the session for the logged-in user issuing the call. No arguments are needed.

To end one or more sessions started by someone other than the logged-in user, see [`invalidateSessions()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-invalidatesessions.md).

## Sample Code—Java

This sample calls `logout()` to log the current user out and writes a message to the console.



```codesegment
public void logoutSample() {
   try {
      connection.logout();
      System.out.println("Logged out.");
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample calls `logout()` to log the current user out and writes a message to the console.



```codesegment
public void logoutSample()
{
   try
   {
      binding.logout();
      Console.WriteLine("Logged out.");
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                                 e.Message + "\n" + e.StackTrace);
   }
}
```

## Arguments

This call uses no arguments. It ends the session for the logged-in user issuing the call, so no arguments are needed. The logged-in user is identified by the [sessionId](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md) specified in the [SessionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md) for this call.

## Response

Void is returned. Because failure of the call means that the session has already been logged out, no results are needed. Any unexpected error, such as system unavailability, throws an error that should be handled by your client application.

## Faults

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
