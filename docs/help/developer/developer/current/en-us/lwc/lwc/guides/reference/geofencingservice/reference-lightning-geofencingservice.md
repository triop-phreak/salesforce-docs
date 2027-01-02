---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ada3267a5e1b540f643584818e6022263e77c16ae0fb53b8a4e4831e6160ecba
title: GeofencingService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79b728918a68502295c5c9d3b9161604d659afc949f1ba4c8f2737462132a19c
products:
  - Salesforce Platform
---
# GeofencingService API

Create and monitor geofences in a Lightning web component. 

The **Syntax** sections in the next topics use TypeScript formatting. We use this formatting to make the API syntax easier to understand. For example, functions can be described by the function name, parameter name and type, and a return type like this one.


```js
startMonitoringGeofence(geofence: Geofence): Promise<String>
```


Optional parameters are appended with `?` like `objectInfo?: ObjectInfo`. For more information, see the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/functions.html).

For more information on how GeofencingService works, see [Monitor Geofence Regions on a Mobile Device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_geofencingservice.htm).
