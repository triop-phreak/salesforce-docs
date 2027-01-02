---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5819e638ede5a5448d4e7c9492d4af784df8138fad626fc9e8512252b61c345
title: Creating Records with Remote Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/javascript/pages-remote-objects-using-create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-using-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d94239f293b14aaa4dc4f160cb9cdf11bff8b15e5add450030421bad0485807d
products:
  - Salesforce Platform
---

# Creating Records with Remote Objects

Create a record by calling `create()` on a Remote Objects model instance.

`create()` accepts two arguments, both optional.

```javascript
RemoteObjectModel.create({field_values}, callback_function)
```

The `field_values` block enables you to define and create a record in one statement. Set field values as you do when you create a model, using a JSON string. For example, the following two calls to `create()` are equivalent.

```javascript
var ctDetails = { FirstName: 'Marc', LastName: 'Benioff' };

// Call create() on an existing Contact model, with no arguments
var ct = new RemoteObjectModel.Contact(ctDetails);
ct.create();

// Call create() on an empty Contact model, passing in field values
var ct = new RemoteObjectModel.Contact();
ct.create(ctDetails);
```

`create()` doesn’t return a result directly. The callback function enables you to handle the server response asynchronously.

**note:** All server operations that use Remote Objects are performed asynchronously. Any code that depends on the request being completed, including handling returned results, must be placed in the callback function.

Your callback function can accept up to three arguments.

```javascript
function callback(Error error, Array results, Object event) { // ... }
```

See [Visualforce Remote Objects Callback Functions](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-callback-functions.md) for details about writing Remote Objects callback functions.

The `Id` field is set on the Remote Object as part of a successful `create()` call. You can access this field in your callback function.

```javascript
var ctDetails = { FirstName: 'Marc', LastName: 'Benioff' };
var ct = new RemoteObjectModel.Contact();
ct.create(ctDetails, function(err) {
    if(err) { 
        console.log(err);
        alert(err.message);
    }
    else {
        // this is the contact
        console.log(ct.log());     // Dump contact to log
        console.log(ct.get('Id')); // Id is set when create completes
    }
});

```

Note the use of the `log()` function; it’s the equivalent of `toString()` for Remote Objects.

**note:** For clarity, this example uses a global variable, `ct`, which isn’t a best practice. See [Visualforce Remote Objects Callback Functions](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-callback-functions.md) for better techniques.

**See Also**  


-   [Visualforce Remote Objects Callback Functions](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-callback-functions.md)

