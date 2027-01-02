---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb6e4727c25d5d53e31a6c081064f0f4556381eedcf1387bab8fad329848e72b
title: Creating Visualforce Pages That Work in Mobile and Desktop
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-pages-multipurpose.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-pages-multipurpose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac3f2b5f0f7f51d4e138e2ce53d0a6dc6f35c522110e0d6fcd141f99266f0023
products:
  - Salesforce Platform
---

# Creating Visualforce Pages That Work in Mobile and Desktop

Create Visualforce pages that work well in both the Salesforce mobile app and the full Salesforce site by writing code that adapts to the context it’s running in.

The Salesforce mobile app provides a framework for handling various navigation controls and events. That framework isn’t available to Visualforce pages when they run on the full Salesforce site, because the `sforce` object is injected onto pages only inside the app. This means that, for pages shared between the Salesforce mobile app and the full Salesforce site, you’ll want to write code that uses the `sforce` object when it’s available, and standard Visualforce navigation when it’s not.

For example, here is a bit of JavaScript that runs after a JavaScript remoting request successfully returns from the `@RemoteAction` method that creates a quick order. This code is from a Visualforce page that’s used as a custom action, which adds it to the action bar in the Salesforce mobile app and the publisher menu in the full Salesforce site. It needs to work in both places. The intent of the code is to navigate to the detail page for the account for whom the order was placed:

```javascript
// Go back to the Account detail page
if( (typeof sforce != 'undefined') && sforce && (!!sforce.one) ) {
    // Salesforce app navigation
    sforce.one.navigateToSObject(aId);
}
else {
    // Set the window's URL using a Visualforce expression
    window.location.href = 
        '{!URLFOR($Action.Account.View, account.Id)}';
}

```

The `if` statement checks to see if the `sforce` object is available and usable. This is only true if the page is running inside the app. If `sforce` is available, the mobile navigation management system is used to go to the account’s detail page.

If the `sforce` object isn’t available, trying to use it to navigate anywhere results in a JavaScript error, and no navigation. So, instead, the code sets the window’s URL using a Visualforce expression that returns the URL for the account’s detail page. You don’t want to do this in the app because the navigation event will be lost by the framework, but it’s required in normal Visualforce.

**note:** It’s a best practice to factor out common tests like this one into their own helper function. You could add something like the following to a JavaScript static resource, and then just call `ForceUI.isSalesforce1()` in your if conditions. Then, if the detection logic changes, you only have to update it in one place.

```javascript
(function(myContext){
    myContext.ForceUI = myContext.ForceUI || {};

    myContext.ForceUI.isSalesforce1 = function() {
        return((typeof sforce != 'undefined') && sforce && (!!sforce.one));
    }
})(this);
```

