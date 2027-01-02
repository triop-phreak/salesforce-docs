---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07b15e729fe98bc0e062e321323946b0c06b6d264fc805f03805be2044d51a27
title: getUserInfo()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-getuserinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getuserinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fed118511d0566d52831e76f2f00011f3c550334d07a5ad2075a8ee79d6c6d2
products:
  - Salesforce Platform
---

# `getUserInfo()`

Retrieves personal information for the user associated with the current session.

## Syntax

```java
getUserInfoResult result = connection.getUserInfo();
```

## Usage

Use [`getUserInfo()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getuserinfo.md) to obtain personal information about the currently logged-in user. This convenience API call retrieves and aggregates common profile information that your client application can use for display purposes, performing currency calculations, and so on.

The `getUserInfo()` call applies only to the username under which your client application has logged in. To retrieve additional personal information not found in the [getUserInfoResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getuserinfo-getuserinforesult.md) object, you can call [`retrieve()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-retrieve.md) on the [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm) object and pass in the [`userID`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getuserinfo-getuserinforesult.md) returned by this call. To retrieve personal information about other users, you could call `retrieve()` (if you know their user ID) or [`query()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query.md) on the [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm) object.

## Sample Code—Java

This sample calls `getUserInfo()` and writes information about the current user to the console.



```codesegment
public void doGetUserInfo() {
   try {
      GetUserInfoResult result = connection.getUserInfo();
      System.out.println("\nUser Information");
      System.out.println("\tFull name: " + result.getUserFullName());
      System.out.println("\tEmail: " + result.getUserEmail());
      System.out.println("\tLocale: " + result.getUserLocale());
      System.out.println("\tTimezone: " + result.getUserTimeZone());
      System.out.println("\tCurrency symbol: " + result.getCurrencySymbol());
      System.out.println("\tOrganization is multi-currency: " +
            result.isOrganizationMultiCurrency());
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample calls `getUserInfo()` and writes information about the current user to the console.



```codesegment
public void doGetUserInfo()
{
   try
   {
      GetUserInfoResult result = binding.getUserInfo();
      Console.WriteLine("\nUser Information");
      Console.WriteLine("\tFull name: " + result.userFullName);
      Console.WriteLine("\tEmail: " + result.userEmail);
      Console.WriteLine("\tLocale: " + result.userLocale);
      Console.WriteLine("\tTimezone: " + result.userTimeZone);
      Console.WriteLine("\tCurrency symbol: " + result.currencySymbol);
      Console.WriteLine("\tOrganization is multi-currency: " +
            result.organizationMultiCurrency);
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                        e.Message + "\n" + e.StackTrace);
   }
}
```

## Arguments

None.

## Response

[getUserInfoResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getuserinfo-getuserinforesult.md)

## Fault

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [Utility Calls](https://developer.salesforce.com/docs/platform/api/guide/utility-calls.md)
