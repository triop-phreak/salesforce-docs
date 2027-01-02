---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 719edcbf43e41a9c5f4bc4dd268646a70c6d685ce5c5378b98c33d5e745e9f79
title: Force.RemoteObjectCollection Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-endpoints-collect.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-endpoints-collect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bc8b677c4d2b6b36be0df0fdfc4cf2686487681f1b54a6ee6919cdefebd6a2d
products:
  - Mobile App
---
# Force.RemoteObjectCollection Class

To support collections of fetched objects, Mobile Sync introduces the `Force.RemoteObjectCollection` abstract class. This class serves as a layer of abstraction between `Force.SObjectCollection` and Backbone.Collection. Instead of directly subclassing Backbone.Collection, Force.SObjectCollection now subclasses Force.RemoteObjectCollection, which in turn subclasses `Backbone.Collection`. `Force.RemoteObjectCollection` does everything `Force.SObjectCollection` formerly did except communicate with the server.

## Implementing Custom Endpoints with fetchRemoteObjectFromServer()

The`RemoteObject.fetchRemoteObjectFromServer()` prototype method handles server interactions. This method uses the REST API to run SOQL/SOSL and MRU queries. If you want to use arbitrary server end points, create a subclass of `Force.RemoteObjectCollection` and implement `fetchRemoteObjectFromServer()`. This method is called when you call `fetch()` on an object of your subclass, if the object is currently configured to fetch from the server.

When the `app.models.FileCollection.fetchRemoteObjectsFromServer()` function returns, it promises an object containing valuable information and useful functions that use metadata from the response. This object includes:

- `totalSize`: The number of files in the returned collection

- `records`: The collection of returned files

- `hasMore`: A function that returns a boolean value that indicates whether you can retrieve another page of results

- `getMore`: A function that retrieves the next page of results (if `hasMore()` returns true)

- `closeCursor`: A function that indicates that you’re finished iterating through the collection

These functions leverage information contained in the server response, including `Files.length` and `nextPageUrl`.

## Example

The HybridFileExplorer sample application also demonstrates how to use `Force.RemoteObjectCollection`. This example calls the Connect REST API to iterate over a list of files. It supports three REST operations: `ownedFilesList`, `filesInUsersGroups`, and `filesSharedWithUser`.

You can write functions such as `hasMore()` and `getMore()`, shown in this example, to navigate through pages of results. However, since apps don’t call `fetchRemoteObjectsFromServer()` directly, you capture the returned promise object when you call `fetch()` on your collection object.

```javascript
app.models.FileCollection = Force.RemoteObjectCollection.extend({
  model: app.models.File,

  setCriteria: function (key) {
    this.config = { type: key };
  },

  fetchRemoteObjectsFromServer: function (config) {
    var fetchPromise;
    switch (config.type) {
      case "ownedFilesList":
        fetchPromise = Force.forceJsClient.ownedFilesList("me", 0);
        break;
      case "filesInUsersGroups":
        fetchPromise = Force.forceJsClient.filesInUsersGroups("me", 0);
        break;
      case "filesSharedWithUser":
        fetchPromise = Force.forceJsClient.filesSharedWithUser("me", 0);
        break;
    }

    return fetchPromise.then(function (resp) {
      var nextPageUrl = resp.nextPageUrl;
      return {
        totalSize: resp.files.length,
        records: resp.files,
        hasMore: function () {
          return nextPageUrl != null;
        },
        getMore: function () {
          var that = this;
          if (!nextPageUrl) return null;
          return;
          forceJsClient.queryMore(nextPageUrl).then(function (resp) {
            nextPageUrl = resp.nextPageUrl;
            that.records.pushObjects(resp.files);
            return resp.files;
          });
        },
        closeCursor: function () {
          return $.when(function () {
            nextPageUrl = null;
          });
        },
      };
    });
  },
});
```
