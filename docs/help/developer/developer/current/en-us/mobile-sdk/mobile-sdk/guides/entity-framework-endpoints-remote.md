---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ddee5d89a1b79bcb177e76a2ee2428a8f97e941e5405fc7b535bf70ee471e5c
title: Force.RemoteObject Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-endpoints-remote.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-endpoints-remote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b45a96461619f79c695e0ab9fc5c34924d0b918cfd74623a16cfb02207a8a3d
products:
  - Mobile App
---
# Force.RemoteObject Class

To support arbitrary REST calls, Mobile Sync introduces the `Force.RemoteObject` abstract class. `Force.RemoteObject` serves as a layer of abstraction between `Force.SObject` and `Backbone.Model`. Instead of directly subclassing `Backbone.Model`, `Force.SObject` now subclasses `Force.RemoteObject`, which in turn subclasses `Backbone.Model`. `Force.RemoteObject` does everything `Force.SObject` formerly did except communicate with the server.

## Calling Custom Endpoints with `syncRemoteObjectWithServer()`

The `RemoteObject.syncRemoteObjectWithServer()` prototype method handles server interactions. `Force.SObject` implements `syncRemoteObjectWithServer()` to use the Salesforce Platform REST API. If you want to use other server end points, create a subclass of `Force.RemoteObject` and implement `syncRemoteObjectWithServer()`. This method is called when you call `fetch()` on an object of your subclass, if the object is currently configured to fetch from the server.



## Example

The FileExplorer sample application is a Mobile Sync app that shows how to use `Force.RemoteObject`. HybridFileExplorer calls the Connect REST API to manipulate files. It defines an `app.models.File` object that extends `Force.RemoteObject`. In its implementation of `syncRemoteObjectWithServer()`, `app.models.File` calls `Force.forceJsClient.fileDetails()`, which wraps the `/chatter/files/fileId` REST API.

```javascript
app.models.File = Force.RemoteObject.extend({
  syncRemoteObjectWithServer: function (method, id) {
    if (method != "read") throw "Method not supported " + method;
    return Force.forceJsClient.fileDetails(id, null);
  },
});
```
