---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8897119d7b7237f609de289075f22424040a989183c65f64d8426305114a77a6
title: Understand Lightning Out 2.0 Architecture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-architecture.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-architecture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d60821d6cdcc13d2ad0936848fe02478c6a241d30a969418388c785bd448252
products:
  - Salesforce Platform
---
# Understand Lightning Out 2.0 Architecture

Learn how Lightning Out 2.0 provides ‌access to Salesforce on external host pages while securely encapsulating embedded Lightning web components (LWCs). Examine the Lightning Out 2.0 app code and understand how the elements interact with each other and the host page.

## Lightning Out 2.0 JavaScript Library

Include the Lightning Out 2.0 JavaScript library as a script on the external host page.

```html
<script
  type="text/javascript"
  async=""
  src="https://MY_DOMAIN_NAME.my.salesforce.com/lightning/lightning.out.latest/index.iife.prod.js"
></script>
```

The Lightning Out 2.0 code block that the Lightning Out 2.0 App Manager provides includes the `script` element and its attributes. See [Build a Lightning Out 2.0 App](https://help.salesforce.com/s/articleView?id=platform.lightning_out_build.htm&type=5) in _Salesforce Help_.

## Lightning Out 2.0 App Component

When a host page initializes the Lightning Out 2.0 script, custom [web components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) are created in the context of the external host page. One of these components is `lightning-out-application`, which contains the base configuration for the Lightning Out 2.0 app. It doesn’t have a UI element.

```html
<lightning-out-application
  frontdoor-url="https://MY_DOMAIN_NAME.salesforce.com/secur/frontdoor.jsp?..."
  app-id="18_DIGIT_SALESFORCE_ID"
  components="c-my-lwc,complex_ns-lwc-component"
>
</lightning-out-application>
```

`lightning-out-application` requires three attributes.

- `frontdoor-url`
  - : The frontdoor URL used to establish the Salesforce session. You must set this attribute dynamically at run time. See [Set Up Authentication for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_auth.htm&type=5) in _Salesforce Help_.
- `app-id`
  - : The 18-digit Lightning Out 2.0 app ID, for example `1Usfi200000006TCAQ`. You can find this value in the Lightning Out 2.0 App Manager in Setup. If you created a Lightning Out 2.0 app before Spring ’26, this attribute isn’t required.
- `components`
  - : A comma-separated list of LWC components to embed in the external page. Use the format `c-my-component`, where hyphens (`-`) separate the namespace and the parts of the component name. If the namespace is mixed cased, separate the parts of the namespace with an underscore (`_`). For example, enter `complex_ns-lwc-component` for complexNs/lwcComponent. You must also add the components to the Lightning Out 2.0 app in the Lightning Out 2.0 App Manager. See [Build a Lightning Out 2.0 App](https://help.salesforce.com/s/articleView?id=platform.lightning_out_build.htm&type=5) in _Salesforce Help_.

The Lightning Out 2.0 code block that the Lightning Out 2.0 App Manager provides includes `lightning-out-application`, as well as the `app-id` and `components` attributes.

## Lightning Out 2.0 Web Components

The other Lightning Out 2.0 web components mirror the LWC components added to the Lightning Out 2.0 app. The names of these components are defined in the `components` attribute of `lightning-out-application`.

```html
<c-my-lwc style="--custom-color: brown;"></c-my-lwc>
<complex_ns-lwc-component
  ex-attr="ex-value"
  other-ex-attr="other-ex-value"
></complex_ns-lwc-component>
```

Each Lightning Out 2.0 web component contains an iframe that becomes the root of a [closed shadow DOM](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM). Because the iframe is in the shadow DOM, JavaScript on the host page can’t directly see or manipulate content inside the iframe. Inside the iframe, the actual LWC component runs in the Salesforce context instead of the context of the host page.

On each Lightning Out 2.0 web component, you can set values for any attribute that the corresponding LWC component supports. Passing an unsupported attribute doesn't trigger compilation or run-time errors, but that attribute’s value isn’t set on the LWC component. You can set supported attributes declaratively with HTML, programmatically with JavaScript, or as JSON properties in the Lightning Out 2.0 App Manager.

For example, the Lightning Out 2.0 component `c-my-lwc` has a `style` attribute set to `"--custom-color: brown;"`. `style` is a global attribute, and the LWC component `c-my-lwc` has the CSS custom property `--custom-color` defined in its stylesheet. Therefore, the Lightning Out 2.0 component `c-my-lwc` can pass this attribute to the LWC component `c-my-lwc` in the iframe and override its styling. To learn more about passing attributes, see [Set Component Styles and Properties in a Lightning Out 2.0 App](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-component-properties.md).

## Lightning Out 2.0 Markup

To show how the elements of a Lightning Out 2.0 app work together, here’s the expanded markup for a Lightning Out 2.0 app as it’s embedded in a host page.

```html
<!-- Host page context-->
<body>
  <!--Lightning Out 2.0 JS library -->
  <script
    type="text/javascript"
    async=""
    src="https://MY_DOMAIN_NAME.my.salesforce.com/lightning/lightning.out.latest/index.iife.prod.js"
  ></script>
  <!-- Lightning Out 2.0 web component: base configuration -->
  <lightning-out-application
    app-id="18_DIGIT_SALESFORCE_ID"
    frontdoor-url="https://MY_DOMAIN_NAME.salesforce.com/secur/frontdoor.jsp?..."
    components="c-my-lwc"
  >
  </lightning-out-application>
  <!-- Lightning Out 2.0 web component -->
  <c-my-lwc style="--custom-color: brown;">
    <!-- shadow DOM open -->
    <iframe>
      <html>
        <!-- Salesforce context -->
        <body>
          <!-- Lightning web component -->
          <c-my-lwc style="--custom-color: brown;"></c-my-lwc>
        </body>
      </html>
    </iframe>
    <!-- shadow DOM close -->
  </c-my-lwc>
</body>
```

## Lightning Out 2.0 Lifecycle Events

To track the lifecycle of a Lightning Out 2.0 app, Lightning Out 2.0 fires these custom events.

- `lo.application.ready`: Fires if a Salesforce session is successfully established.
- `lo.application.error`: Fires if a Salesforce session can’t be established. The `detail` property of the event has two properties.
  - `message`: The error message.
  - `originalError`: The original error generated inside the Salesforce context.
- `lo.component.ready`: Fires if a Lightning Out 2.0 component successfully renders with the embedded LWC component.
- `lo.component.error:` Fires if a Lightning Out 2.0 component either fails to render or encounters an error from the embedded LWC component during run time. The `detail` property of this event has two properties.
  - `message`: The error message.
  - `originalError`: The original error generated inside the Salesforce context.

## Lightning Out 2.0 Initialization Flow

With these events in mind, let’s summarize the Lightning Out 2.0 app initialization flow.

1. An end user opens the host page.
2. The host page uses the [UI Bridge API](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.frontdoor_singleaccess.htm&type=5) to exchange a valid Salesforce access token or Session ID for a frontdoor url. If the end user isn’t already logged into Salesforce, the OAuth authorization flow is initiated.
3. After receiving the frontdoor URL, the host page sets the `frontdoor-url` attribute on `lightning-out-application`.
4. The Lightning Out 2.0 script uses the frontdoor URL to initialize the `lightning-out-application` app and establish a Lightning Out 2.0 session.
5. If the session is established successfully, the Lightning Out 2.0 app fires the `lo.application.ready` custom event.
6. The other Lightning Out 2.0 web components are initialized. Each component contains an iframe that becomes the root element of a shadow DOM.
7. Inside the iframes, the corresponding custom LWC components are initialized. The LWC components run in the Salesforce context.
8. The Lightning Out 2.0 web components, still running in the context of the host page, render the iframes that contain the embedded LWC components.
9. If the components render successfully, the Lightning Out 2.0 app fires the `lo.component.ready` custom event.

**See Also**

- [_Salesforce Help_: Set Up Authentication for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_2_intro.htm&type=5)
- [_Salesforce Help_: Build a Lightning Out 2.0 App](https://help.salesforce.com/s/articleView?id=platform.lightning_out_build.htm&type=5)
- [Set Component Styles and Properties in a Lightning Out 2.0 App](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-component-properties.md)
- [Handle Lightning Out 2.0 App Events](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-events.md)
