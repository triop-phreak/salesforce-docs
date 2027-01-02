---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f31c29a38ee48956b57fb5190002ae14678f7c57e435dab6178efcdef1464b1
title: RootViewController Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-native-rootviewcontroller.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-rootviewcontroller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d28a7a5e596136db4391e0da68fa4faca1916fa30ac4de029f8a5f6876e82eae
products:
  - Mobile App
---
# RootViewController Class

A root view controller displays the first custom view that your app presents. In Objective-C apps, this view is the one at the bottom, or root, of your view stack. For the Mobile SDK Objective-C template project, Mobile SDK appropriately names its root view controller class `RootViewController`. This class sets up a mechanism for your app’s interactions with the Salesforce REST API. Regardless of how you define your root view controller, you can reuse the template app’s code for retrieving Salesforce data through REST APIs.

## RootViewController Design

As the sole custom view controller in a basic Mobile SDK app, the `RootViewController` class covers only the bare essentials. Its two primary tasks are:

- Use Salesforce REST APIs to query Salesforce data
- Display the Salesforce data in a table

This app retrieves Salesforce data by issuing an asynchronous REST request in the form of a SOQL query. In this case, the query is a simple SELECT statement that gets the `Name` field from up to 10 Contact records. The app displays the query results in a static read-only table. Mobile SDK leverages the current user’s authenticated credentials to form and send the REST request.

## Swift Implementation

Beginning in Mobile SDK 9.0, the Swift template app no longer defines a `RootViewController` class. Instead, it uses SwiftUI views and models with Combine extensions to accomplish the same goals, as described in [Native Swift Template](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-swiftui-template.md).



## Objective-C Implementation

In Objective-C, the `RootViewController` class inherits `UITableViewController` and implements the `SFRestDelegate` protocol. The action begins with an override of the `viewDidLoad` method of `UIViewController`:



```nolang
- (void)viewDidLoad
{
    [super viewDidLoad];
    self.title = @"Mobile SDK Sample App";

    SFRestRequest *request =
        [[SFRestAPI sharedInstance]
            requestForQuery:@"SELECT Name FROM Contact LIMIT 10"
                 apiVersion:kSFRestDefaultAPIVersion];
    [[SFRestAPI sharedInstance] send:request delegate:self];
}
```

After calling the superclass method and setting the view’s title, the app creates and sends its REST request. Notice that the `requestForQuery` and `send:delegate:` messages are sent to a singleton shared instance of the `SFRestAPI` class. You use this singleton object for all REST requests.

After the apps sends the REST request, Salesforce responds by passing status messages and, hopefully, data to the delegate listed in the `send:delegate:` message. In this case, the delegate is the `RootViewController` object itself:

```nolang
[[SFRestAPI sharedInstance] send:request delegate:self];
```

For handling REST responses, the Objective-C `RootViewController` uses the `SFRestDelegate` protocol instead of the `sendRestRequest:failBlock:completeBlock:` block method. The response arrives in one of the `SFRestDelegate` callback methods. For successful requests, the code handles Salesforce data in the `request:didSucceed:rawResponse:` callback:



```nolang
- (void)request:(SFRestRequest *)request
     didSucceed:(id)jsonResponse
    rawResponse:(NSURLResponse *)rawResponse {

    NSArray *records = jsonResponse[@"records"];
    [SFLogger d:[self class]
         format:@"request:didLoadResponse: #records: %lu",
             (unsigned long)records.count];
    self.dataRows = records;
    dispatch_async(dispatch_get_main_queue(), ^{
        [self.tableView reloadData];
    });
}
```

As the use of the `id` data type suggests, this code handles JSON responses in generic Objective-C terms. It addresses the `jsonResponse` object as an instance of `NSDictionary` and treats its records as an `NSArray` object. Because `RootViewController` implements `UITableViewController`, it’s simple to populate the table in the view with extracted records.
