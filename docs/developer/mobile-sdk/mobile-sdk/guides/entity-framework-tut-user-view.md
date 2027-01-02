---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d807cb1d6f8863d9dd5facbecbf10c928dbe3a11a9bc4fec3c290087cdb645
title: Add the User View
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-tut-user-view.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-tut-user-view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e607e72a1201140ca5ee3e09a0712564d1466676fb6f2a7eace1f1c80e441c98
products:
  - Mobile App
---
# Add the User View

Finally, you add a simple page view that displays a selected customer’s details. This view is the second page in this app. The customer navigates to it by tapping an item in the Users list view. The `user-page` template defines a **Back** button that returns the customer to the search list.

1.  Immediately after the `UserListItemView` view definition, create the view for a customer’s details. Extend `Backbone.View` again. For the remainder of this procedure, add all code in the `extend({})` block.

    ```javascript
    app.views.UserPage = Backbone.View.extend({});
    ```

2.  Specify the template to be instantiated.

    ```javascript
    app.views.UserPage = Backbone.View.extend({
      template: _.template($("#user-page").html()),
    });
    ```

3.  Implement a `render()` function. This function re-reads the model and converts it first to JSON and then to HTML.

    ```javascript
    app.views.UserPage = Backbone.View.extend({
      template: _.template($("#user-page").html()),

      render: function (eventName) {
        $(this.el).html(this.template(this.model.toJSON()));
        return this;
      },
    });
    ```

## Example

Here’s the complete extension.

```javascript
app.views.UserPage = Backbone.View.extend({
  template: _.template($("#user-page").html()),
  render: function (eventName) {
    $(this.el).html(this.template(this.model.toJSON()));
    return this;
  },
});
```
