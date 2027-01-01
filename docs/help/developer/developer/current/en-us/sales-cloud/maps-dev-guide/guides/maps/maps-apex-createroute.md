---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f65b043914f9b3522e43da54a8bc86ba2b80e939117ba766174c0c8df6a22055
title: Create a Route
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/maps-dev-guide/guides/maps/maps-apex-createroute.md
canonical_url: https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-createroute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46f3fdf68962465241cbcb80356780edb2bf65c5ac78592511e8f028b2c78645
products:
  - Salesforce Maps
---



# Create a Route

The `CreateRoute()` Apex method creates a record that includes a list of waypoints that reps access in Salesforce Maps. The record doesn't include a route between waypoints.

## Signature

```apex
maps__Route__c maps.API.CreateRoute(map<string,object> options)
```

Where,

-   `maps__Route__c` is a Salesforce Maps route record containing a list of waypoints.
-   `maps` is the namespace that's available after you install Salesforce Maps.
-   `API` is the class that contains the global methods exposed to developers.
-   `CreateRoute()` is the method.

## Allocations

This method requires 2–25 waypoints.

## Sample Code

This code returns a `maps__Route__c` record of waypoints of accounts with billing addresses in Atlanta.

**warning:** If you invoke methods within a flow, process builder, or trigger, avoid uncommitted work errors when you perform one of the following.

-   Call the methods through a future method
-   Call the methods as queueable

Uncommitted work errors can also arise if calling out to Salesforce Maps methods more than one time in a single transaction and the Salesforce Maps token hasn’t refreshed in the last 24 hours. If these errors occur, separate each callout into individual transactions.

Different processes refresh the token, such as plotting a route or schedule. The refresh process is almost immediate after each qualifying action occurs.


**Input Format of Waypoints**

```nolang
{
version: '1', // Required. Version of the API endpoint. Must be '1'.
name: 'String', // Name of the new route record.
date: Date, // Time and date in Epoch format that the route is created for. Default is the current time and date.
waypoints: [ {recordId:String, lat:Decimal, lng:Decimal, address:String, order: Integer, baseobjectid: String, markerlayerid: String, notes:String}, {...} ] // List of waypoint objects.
}

```

**Example**

```apex
// Create a list of waypoints.
List<Map<String,Object>> waypoints = new List<Map<String,Object>>();

// Retrieve the list of billing addresses from the database and
// add them to the waypoints object.
List<Account> accountList = [Select Id,BillingStreet,BillingCity,BillingState,BillingPostalcode, BillingLatitude,BillingLongitude From Account Where BillingCity = 'Atlanta' LIMIT 25];

for(Integer i = 0; i < accountList.size(); i++){
    Account thisAccount = accountList[i];
    String address = thisAccount.BillingCity + ', ' + thisAccount.BillingState + ' ' + thisAccount.BillingPostalCode;
    waypoints.add(new Map<String,Object>{
        'lat' => thisAccount.BillingLatitude,
        'lng' => thisAccount.BillingLongitude,
        'address' => address,
        'recordId' => thisAccount.id,
        'baseobjectid' => 'a0N0t000002hEyvEAE',
        'markerlayerid' => 'a0v0t000001wE91AAE',
        'order' => i + 1
    });
}

// Build the request.
Map<String,Object> request = new Map<String,Object>();
request.put('version','1');
request.put('name','Atlanta Accounts Route');
request.put('waypoints',waypoints);

// Call the CreateRoute() method with the waypoints.
maps__Route__c response = maps.API.CreateRoute(request);

// Log the route record output in JSON format.
system.debug(JSON.serialize(response));
```

## Sample Response

This method returns a `maps__Route__c` record, which inserts the waypoints that appear in Salesforce Maps. This JSON response illustrates the essential data stored in the route record.

```nolang
{
  "attributes": {
    "type": "maps__Route__c",
    "url": "/services/data/v51.0/sobjects/maps__Route__c/a0y0t000001ht8HAAQ"
  },
  "Name": "Atlanta Accounts Route",
  "maps__Date__c": "2021-05-04",
  "Id": "a0y0t000001ht8HAAQ"
}
```

