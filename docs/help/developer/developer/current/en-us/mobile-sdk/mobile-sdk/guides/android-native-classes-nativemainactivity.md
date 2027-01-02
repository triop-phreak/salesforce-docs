---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e565b3b27e36337a7e7094a237adcbccd1bfd635c53f21d1e81db68ff6b4de6b
title: SalesforceActivity, SalesforceListActivity, and SalesforceExpandableListActivity Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-nativemainactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-nativemainactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57e02902c3970481ae9d1cac72b5851640f815e6d251b7adad2b0d8cbd74a6fa
products:
  - Mobile App
---
# SalesforceActivity, SalesforceListActivity, and SalesforceExpandableListActivity Classes

`SalesforceActivity`, `SalesforceListActivity`, and `SalesforceExpandableListActivity` are the skeletal base classes for native SDK activities. They extend `android.app.Activity`, `android.app.ListActivity`, and `android.app.ExpandableListActivity`, respectively.

Each of these activity classes contains a single abstract method:



```java
public abstract void onResume(RestClient client);
```

This method overloads the `Activity.onResume()` method, which is also implemented by the class. The Mobile SDK superclass delegate, `SalesforceActivityDelegate`, calls your overload when it has created a `RestClient` instance. Use this method to cache the client that’s passed in, and then use that client to perform your REST requests. For example, in the Kotlin Mobile SDK template app, the `MainActivity` class uses the following code:



```java
override fun onResume(client: RestClient) {
    // Keeping reference to rest client
    this.client = client

    // Show everything
    findViewById<ViewGroup>(R.id.root).visibility = View.VISIBLE
}
```
