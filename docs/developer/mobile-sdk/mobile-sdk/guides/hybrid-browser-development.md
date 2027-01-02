---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70bced94cc469b3d79dd9c82cbc0d32b4bf4f0babd25fcced21eddb9f32b86c4
title: About Hybrid Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-browser-development.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-browser-development.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ceb1a90ee111ee6d36ea2abab2f32b6c4cf3ff92ba19f3fe0a1acce7071c76c
products:
  - Mobile App
---
# About Hybrid Development

JavaScript development in a browser is straightforward. After you’ve altered the code, you merely refresh the browser to see your changes. Developing hybrid apps with the Mobile SDK container requires you to recompile and rebuild after you make changes. For this reason, we recommend you develop your hybrid app directly in a browser, and only run your code in the container in the final stages of testing.

We recommend developing in a browser such as Google Chrome that comes bundled with developer tools. These tools let you access the symbols and code of your web application during runtime.

Mobile SDK JavaScript libraries give you a choice to code with traditional callback functions:

```nolang
traditionalCallbackMethod(args, onSuccess, onFailure)
```

or using promises:

```javascript
promiseBasedMethod(args).then(onSuccess).catch(onFailure);
```

Using the callback function, you can write:

```javascript
self.smartstoreClient.removeSoup(soupName,
    onSuccessRemoveSoup(soupName),
    onErrorRemoveSoup(soupName));
...

function onSuccessRemoveSoup(name) {…}
function onErrorRemoveSoup(name) {…}
```

Promises help you keep your asynchonous code inline, making it easier to follow. Using the promise function, you can rewrite the callback code like this:

```javascript
self.smartstoreClient.removeSoup(soupName)
    .then(function(soupName) {
        ...
    })
    .catch(function(soupName) {
	  ...
    })

```
