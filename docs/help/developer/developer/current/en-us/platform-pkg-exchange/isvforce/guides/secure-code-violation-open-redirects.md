---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e8ed2077ba09872b52271384a5c20021f9f6a8f263b89021bf4f30c20fe9545
title: Open Redirects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-open-redirects.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-open-redirects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1b279a9ebfd0627b3cd54081ddc4ff6660494e6dc7d9b3d226919b13b0806ec
products:
  - AppExchange
---

# Open Redirects

An open redirect occurs when an application dynamically redirects to a user-controlled parameter value without any validation. Prevent open redirects by using hardcoded redirects.

Open redirects are also known as arbitrary or unvalidated redirects. This vulnerability is used in phishing attacks to redirect users to any URL.

## Apex Example

In this function definition, the `String.redirect`statement retrieves the `redirect` URL parameter for the current page. The parameter is used to craft a redirection URL, and then to perform a client-side redirect to the crafted URL.

```apex
public PageReference changepassword(){
   PageReference savePage;
   String redirect = ApexPages.currentPage().getParameters().get('redirect');
   redirect = (redirect == NULL) ? '/home/home.jsp' : redirect;
   savePage = new PageReference(redirect);
   savePage.setRedirect(true);
   return savePage;
}
```

The `<apex:form>` Visualforce markup view triggers the `changepassword` action, which results in an open redirect vulnerability in a package.

```apex
<apex:form>
   Redirection action: <apex:inputText value="{!userInput}" />
   <br/><apex:commandButton value="Submit" action="{!changepassword}" />
</apex:form>

```

## Revised Code

Open redirects expose your redirection parameters to potential attackers. You can prevent open redirects using multiple strategies. One strategy is to use hardcoded redirects. In a hardcoded redirect, you set the value explicitly as shown in this example:

```apex
public PageReference changepassword(){
   PageReference savePage;
   savePage = new PageReference('/home/home.jsp');
   savePage.setRedirect(true);
   return savePage;
}

```

To learn more about open redirects and how to prevent them in your code, check out the [Secure Server-Side Development module](https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development) on Trailhead.

