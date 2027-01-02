---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db244ffa9ce24c8ef904d6d74c34cff552a495c526a8bd5191215bbd1c2da958
title: Call Methods on Child Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-javascript-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-javascript-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50696c3002f92a5d77fd2e6c0a75312111a3786cc908d6784b90fdfd75a3a9ae
products:
  - Salesforce Platform
---
# Call Methods on Child Components

To expose a public method, decorate it with `@api`. Public methods are part of a component’s API. To communicate down the containment hierarchy, owner and parent components can call JavaScript methods on child components.

**note:** To communicate up the containment hierarchy, fire an event in a child component and handle it in an owner or container component. See [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/events/events.md).

Check out the `apiMethod` component (previously named `apiFunction`) in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo, which calls a method on its `clock` child component.

## Define a Method

This example exposes a getter for an `isPlaying` property, and `play()`, and `pause()` methods in a `c-video-player` component by adding the `@api` decorator to them. A parent component that contains `c-video-player` can read the property and call the methods. Here’s the JavaScript file.

```javascript
// videoPlayer.js
import { LightningElement, api } from "lwc";

export default class VideoPlayer extends LightningElement {
  @api videoUrl;

  @api
  get isPlaying() {
    const player = this.template.querySelector("video");
    return player !== null && player.paused === false;
  }

  @api
  play() {
    const player = this.template.querySelector("video");
    // the player might not be in the DOM just yet
    if (player) {
      player.play();
    }
  }

  @api
  pause() {
    const player = this.template.querySelector("video");
    if (player) {
      // the player might not be in the DOM just yet
      player.pause();
    }
  }

  // private getter for computed value
  get videoType() {
    return "video/" + this.videoUrl.split(".").pop();
  }
}
```

`videoUrl` is a public property. The `@api` decorator can be used to define a public property, and a public JavaScript method, on a component. Public properties are another part of the component’s public API.

**note:** To access elements that the template owns, the code uses the [`template`](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-dom-work.md) property.

Now, let’s look at the HTML file where the video element is defined.


```html
<!-- videoPlayer.html -->
<template>
  <div class="fancy-border">
    <video autoplay>
      <source src={videoUrl} type={videoType} />
    </video>
  </div>
</template>
```

In a real-world component, `c-video-player` would typically have controls to play or pause the video itself. For this example to illustrate the design of a public API, the controls are in the parent component that calls the public methods.

## Call a Method

The `c-method-caller` component contains `c-video-player` and has buttons to call the `play()` and `pause()` methods in `c-video-player`. Here’s the HTML.


```html
<!-- methodCaller.html -->
<template>
  <div>
    <c-video-player video-url={video}></c-video-player>
    <button onclick={handlePlay}>Play</button>
    <button onclick={handlePause}>Pause</button>
  </div>
</template>
```

Clicking the buttons in `c-method-caller` will play or pause the video in `c-video-player` after we wire up the `handlePlay` and `handlePause` methods in `c-method-caller`.

Here’s the JavaScript file for `c-method-caller`.

```javascript
// methodCaller.js
import { LightningElement } from "lwc";

export default class MethodCaller extends LightningElement {
  video = "https://www.w3schools.com/tags/movie.mp4";

  handlePlay() {
    this.template.querySelector("c-video-player").play();
  }

  handlePause() {
    this.template.querySelector("c-video-player").pause();
  }
}
```

The `handlePlay()` function in `c-method-caller` calls the `play()` method in the `c-video-player` element. `this.template.querySelector('c-video-player')` returns the `c-video-player` element in `methodCaller.html`. The `this.template.querySelector()` call is useful to get access to a child component so that you can call a method on the component.

The `handlePause()` function in `c-method-caller` calls the `pause()` method in the `c-video-player` element.

## Return Values

To return a value from a JavaScript method, use the `return` statement. For example, see the `isPlaying()` method in `c-video-player`.

```javascript
@api get isPlaying() {
    const player = this.template.querySelector('video');
    return player !== null && player.paused === false;
}
```

## Method Parameters

To pass data to a JavaScript method, define one or more parameters for the method. For example, you could define the `play()` method to take a `speed` parameter that controls the video playback speed.

```javascript
@api play(speed) { … }
```

## Query Selectors

The `querySelector()` method is a standard DOM API that returns the first element that matches the selector.

If you’re iterating over an array, consider adding some other attribute to the element, like a `class` or `data-*` value, and using it to select the desired element.

The `querySelectorAll()` method returns an array of DOM Elements.

**note:** Don’t pass an `id` to a query method like `querySelector`. When an HTML template is rendered, `id` values can be transformed into globally unique values. If you use an `id` selector in JavaScript, it doesn’t match the transformed `id`.

For more information, see [developer.mozilla.org/en-US/docs/Web/API/Element/querySelectorAll](https://developer.mozilla.org/en-US/docs/Web/API/Element/querySelectorAll) and [developer.mozilla.org/en-US/docs/Web/API/Element/querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Element/querySelector).

**See Also**

- [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/events/events.md)
- [Public Properties](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md)
- [Decorators](https://developer.salesforce.com/docs/platform/lwc/reference/reference-decorators.md)
