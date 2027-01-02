---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae9b53eb0dd13b61c418f52b07900989a82a2ff737e83ede2f71efbc582760af
title: invalidateSessions()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-invalidatesessions.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-invalidatesessions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b8cc332cc532eb64167e88f9209707bad238bc7f2d70fc920a7449eaa2fafc
products:
  - Salesforce Platform
---

# `invalidateSessions()`

Ends one or more sessions specified by a sessionId.

See [`sessionId`](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md).

## Syntax

```java
InvalidateSessionsResult = connection.invalidateSessions(string[] sessionIds);
```

## Usage

Use this call to end one or more sessions.

You can also use [`logout()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-logout.md) to end just one session, the session of the logged-in user.

## Sample Code—Java

This sample invalidates a set of sessions. The method in this sample takes an array of session IDs passed in as String values. The method then calls `invalidateSessions()` with this array and then checks the results for any errors.



```codesegment
public void invalidateSessionsSample(String[] sessionIds) {
   try {
      InvalidateSessionsResult[] results;
      results = connection.invalidateSessions(sessionIds);
      for (InvalidateSessionsResult result : results) {
         // Check results for errors
         if (!result.isSuccess()) {
            if (result.getErrors().length > 0) {
               System.out.println("Status code: "
                     + result.getErrors()[0].getStatusCode());
               System.out.println("Error message: "
                     + result.getErrors()[0].getMessage());
            }
         } else {
            System.out.println("Success.");
         }
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample invalidates a set of sessions. The method in this sample takes an array of session IDs passed in as String values. The method then calls `invalidateSessions()` with this array and then checks the results for any errors.



```codesegment
public void invalidateSessionsSample(string[] sessionIds)
{
   try
   {
      InvalidateSessionsResult[] results;
      results = binding.invalidateSessions(sessionIds);
      foreach (InvalidateSessionsResult result in results)
      {
         // Check results for errors
         if (!result.success)
         {
            if (result.errors.Length > 0)
            {
               Console.WriteLine("Status code: " +
                  result.errors[0].statusCode);
               Console.WriteLine("Error message: " +
                  result.errors[0].message);
            }
         }
         else
         {
            Console.WriteLine("Success.");
         }
      }
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                                 e.Message + "\n" + e.StackTrace);
   }
}
```

## Arguments

| Name         | Type     | Description                                                                                                                                                                                         |
| ------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sessionIds` | string[] | One or more [`sessionId`](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md) strings. Limit 200. You can obtain your `sessionId` from the [SessionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md). |

## Response

[InvalidateSessionsResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-invalidatesessions-result.md)[]

## Faults

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
