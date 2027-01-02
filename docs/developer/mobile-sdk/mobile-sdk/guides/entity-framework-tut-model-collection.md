---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f42ba78b3686c30ae43366be479a020261e3ab2a2dc4c03525a3458cdbe2ff56
title: Create a Mobile Sync Model and a Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-tut-model-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-tut-model-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41c237520ca4d04a281c8b8c8cd63e493dd08d8ab427c4cc52be9027b58104d7
products:
  - Mobile App
---
# Create a Mobile Sync Model and a Collection

Now that we’ve configured the HTML infrastructure, let’s get started using Mobile Sync by extending two of its primary objects:

- `Force.SObject`
- `Force.SObjectCollection`

These objects extend `Backbone.Model`, so they support the `Backbone.Model.extend()` function. To extend an object using this function, pass it a JavaScript object containing your custom properties and functions.

1.  In the `<body>` tag, create a `<script>` object.

2.  In the `<script>` tag, create a model object for the Salesforce user sObject. Extend `Force.SObject`, and specify the sObject type and the fields we are targeting.

    ```javascript
    app.models.User = Force.SObject.extend({
      sobjectType: "User",
      fieldlist: [
        "Id",
        "FirstName",
        "LastName",
        "SmallPhotoUrl",
        "Title",
        "Email",
        "MobilePhone",
        "City",
      ],
    });
    ```

3.  Immediately after setting the User object, create a `UserCollection` object to hold user search results. Extend `Force.SObjectCollection`, and specify your new model (`app.models.User`) as the model for items in the collection.

    ```javascript
    app.models.UserCollection = Force.SObjectCollection.extend({
      model: app.models.User,
      fieldlist: ["Id", "FirstName", "LastName", "SmallPhotoUrl", "Title"],
    });
    ```

4.  In this collection, implement a function named `setCriteria` that takes a search key and builds a SOQL query using it. You also need a getter to return the key at a later point.

    ```html
    <script>
      // The Models
      // ==========
      // The User Model
      app.models.User = Force.SObject.extend({
          sobjectType: "User",
          fieldlist: ["Id", "FirstName",
              "LastName", "SmallPhotoUrl",
              "Title", "Email",
              "MobilePhone","City"]
      });

      // The UserCollection Model
      app.models.UserCollection = Force.SObjectCollection.extend({
          model: app.models.User
          fieldlist: ["Id", "FirstName", "LastName",
              "SmallPhotoUrl", "Title"],

          getCriteria: function() {
              return this.key;
          },

          setCriteria: function(key) {
              this.key = key;
              this.config = {type:"soql", query:"SELECT "
                  + this.fieldlist.join(",")
                  + " FROM User"
                  + " WHERE Name like '" + key + "%'"
                  + " ORDER BY Name "
                  + " LIMIT 25 "
              };
          }
      });
    </script>
    ```

## Example

Here’s the complete model code.

```javascript

<script>
    // The Models

    // The User Model
    app.models.User = Force.SObject.extend({
        sobjectType: "User",
        fieldlist: ["Id", "FirstName", "LastName",
            "SmallPhotoUrl", "Title", "Email",
            "MobilePhone","City"]
    });

    // The UserCollection Model
    app.models.UserCollection = Force.SObjectCollection.extend({
        model: app.models.User
        fieldlist: ["Id", "FirstName", "LastName",
            "SmallPhotoUrl", "Title"],

        getCriteria: function() {
            return this.key;
        },

        setCriteria: function(key) {
            this.key = key;
            this.config = {
                type:"soql",
                query:"SELECT " + this.fieldlist.join(",")
                + " FROM User"
                + " WHERE Name like '" + key + "%'"
                + " ORDER BY Name "
                + " LIMIT 25 "
             };
        }
    });
</script>
```
