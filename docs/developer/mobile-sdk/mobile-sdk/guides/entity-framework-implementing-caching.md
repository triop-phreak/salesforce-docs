---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f297e1c4390858f422f15dc4dae5f9533086cc2faf309130029efc2ec21438f
title: Implementing Offline Caching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-implementing-caching.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-implementing-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e3d51a7fc9f12d19588040a041677b9f9da90c19b705b206b8a15acd2594873
products:
  - Mobile App
---
# Implementing Offline Caching

To support offline caching, Mobile Sync requires you to supply your own implementations of a few tasks:

- Tracking offline status and specifying the appropriate cache control flag for CRUD operations, as shown in the [`app.models.Account` example](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/samples-account-editor.md#accounteditor-models).
- Collecting records that were edited locally and saving their changes to the server when the device is back online. The following example uses a SmartStore cache query to retrieve locally changed records, then calls the `SyncPage` function to render the results in HTML.

  ```js
  sync: function() {
  	var that = this;
  	var localAccounts = new app.models.AccountCollection();
  	localAccounts.fetch({
  		config: {type:"cache", cacheQuery: {queryType:"exact",
         indexPath:"__local__", matchKey:true}},
  		success: function(data) {
  			that.slidePage(new app.views.SyncPage({model: data}).render());
  		}
  	});
  }

  app.views.SyncPage = Backbone.View.extend({

      template: _.template($("#sync-page").html()),

      render: function(eventName) {
          $(this.el).html(this.template(_.extend(
              {countLocallyModified: this.model.length},
              this.model.toJSON())));
          this.listView = new app.views.AccountListView(
              {el: $("ul",  this.el), model: this.model});
          this.listView.render();
          return this;
      },
  ...
  });
  ```
