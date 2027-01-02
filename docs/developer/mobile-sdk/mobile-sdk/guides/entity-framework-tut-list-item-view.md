---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b7740bfcc971a3aa13b644d442f129c4ef1b5e9bb996efc61c790bade41e43
title: Add the Search Result List Item View
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-tut-list-item-view.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-tut-list-item-view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d962e0d072e9dad85ef0feff3d4a1220a4525ead2a7be22d8b9019bf8449b521
products:
  - Mobile App
---
# Add the Search Result List Item View

To define the search result list item view, you design and implement the view of a single row in a list. Each list item displays the following user fields:

- SmallPhotoUrl
- FirstName
- LastName
- Title

1.  Immediately after the `UserListView` view definition, create the view for the search result list item. Once again, extend `Backbone.View` and indicate that this view is a list item by defining the `tagName` member. For the remainder of this procedure, add all code in the `extend({})` block.

    ```javascript
    app.views.UserListItemView = Backbone.View.extend({});
    ```

2.  Add an `<li>` tag.

    ```javascript
    app.views.UserListItemView = Backbone.View.extend({
      tagName: "li",
    });
    ```

3.  Load the template by calling `_.template()` with the raw content of the `user-list-item` script.

    ```javascript
    template: _.template($("#user-list-item").html()),
    ```

4.  Add a `render()` function. The `template()` function, from `underscore.js`, takes JSON data and returns HTML crafted from the associated template. In this case, the function extracts the customer’s data from JSON and returns HTML that conforms to the `user-list-item` template. During the conversion to HTML, the `template()` function replaces free variables in the template with corresponding properties from the JSON data.

    ```javascript
    render: function(eventName) {
        $(this.el).html(this.template(this.model.toJSON()));
        return this;
    },

    ```

5.  Add a `close()` method to be called from the list view that does necessary cleanup and stops memory leaks.

    ```javascript
    close: function() {
        this.remove();
        this.off();
    }

    ```

## Example

Here’s the complete extension.

```javascript
app.views.UserListItemView = Backbone.View.extend({
  tagName: "li",
  template: _.template($("#user-list-item").html()),
  render: function (eventName) {
    $(this.el).html(this.template(this.model.toJSON()));
    return this;
  },
  close: function () {
    this.remove();
    this.off();
  },
});
```
