---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad242d33dc85d789f5b289dd2719cc58e31a2d60c9bcafbbdd0732b494f939c
title: Integrate Salesforce Personalization with Frontend Frameworks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/integrate-personalization-modern-frontend-frameworks.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-personalization-modern-frontend-frameworks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38d57b705a01abc95e7ae6501ad4da7d411b39872f35e69be308465899c3999b
products:
  - Salesforce Personalization
---
# Integrate Salesforce Personalization with Frontend Frameworks

Seamlessly integrate Salesforce Personalization into frontend frameworks such as React, Vue, Angular, and others using a component-based approach. With this approach, you can create custom components that register themselves as content zones, ensuring robust, reliable delivery and rendering of personalized content.

Traditional DOM manipulation by the SDK can conflict with the virtual DOM or rendering strategies of modern frameworks, causing personalized content to disappear. By creating a custom component that registers itself as a content zone handler, you make sure that personalized content is delivered and rendered using your framework's own methods. This approach works well for any component-based frontend architecture.

## Key Concepts

- Web Personalization Manager (WPM)

  - : The UI for previewing and managing personalized content zones.

- Content Zone Handler

  - : A registration for a specific area or component in your app that can be personalized. Use the Personalization module's `Config.ContentZoneHandler.set` function to register your handler, providing a unique name and configuration object.

## Register a Content Zone Handler

To enable personalization, register each content zone handler using the `set` function. This function ensures that your content zone is recognized by the Personalization module and can be targeted for dynamic content replacement.

```js
SalesforceInteractions.Personalization.Config.ContentZoneHandler.set(
  (ContentZoneHandlerName: String), // For example, "home_banner"
  (ContentZoneHandlerProperties: Object),
);
```

This table describes the parameters required by the `set` function:

| Parameter                      | Type   | Required | Description                                                                              |
| ------------------------------ | ------ | -------- | ---------------------------------------------------------------------------------------- |
| `ContentZoneHandlerName`       | String | Yes      | Unique, machine-friendly name for the content zone handler (for example, `home_banner`). |
| `ContentZoneHandlerProperties` | Object | Yes      | Configuration object defining how the content zone behaves and is rendered.              |

### ContentZoneHandlerProperties Interface

The `ContentZoneHandlerProperties` interface defines the configuration object used when registering a content zone handler.

```ts
interface ContentZoneHandlerProperties {
  onReady: (content: string, metadata: ContentZoneHandlerMetadata) => void;
  onRevert?: (metadata: ContentZoneHandlerMetadata) => void;
  onHighlight?: (highlight: boolean, metadata?: ContentZoneHandlerMetadata) => void;
  path?: string;
  label?: string;
}
```

| Property      | Required?           | Description                                                                                                                                                                                                                                                                                              |
| ------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onReady`     | Yes                 | `onReady` is called when personalized content is ready for rendering. This property receives personalized content from Personalization as an input parameter and enables you to define custom rendering logic inside your component.                                                                     |
| `onRevert`    | No, but recommended | Used only at design time (not at runtime). `onRevert` is called when a preview is cancelled in WPM. When a business user cancels a preview in WPM, your page must revert to rendering the original, non-personalized content of the page.                                                                |
| `label`       | No                  | User-friendly name of the registered content zone handler that appears within WPM. If not provided, this property defaults to showing the handler name.                                                                                                                                                  |
| `path`        | No                  | Used only at design time (not at runtime). Specifies a CSS selector that WPM uses to visually highlight the content zone handler in the page editor. This helps business users easily locate and identify the content zone handler’s position on the page when setting up personalization experiences.   |
| `onHighlight` | No                  | Used only at design time (not at runtime). Custom logic for WPM to visually highlight the content zone handler. Use `onHighlight` only if you can't use the `path` property. For example, when your component uses Shadow DOM or other advanced rendering techniques that make CSS selectors unreliable. |
|               |

**important:** Don't define both `path` and `onHighlight` at the same time.

### Example: Personalization Content Handler using Vanilla JavaScript

Here's an example that demonstrates how to implement a content zone handler using vanilla JavaScript:

```html
<div id="hero_banner_element"></div>

<script type="text/javascript">
  window.SalesforceInteractions.Personalization.Config.ContentZoneHandler.set(
    /** Define the content zone name */
    "hero_banner",

    /** Define the content zone configuration */
    {
      /** Optionally define a content zone label that will be displayed in the UI */
      label: "Hero Banner",

      /** Optionally specify a CSS selector for the content zone. 
                It will be used to highlight the content zone on the page in WPM */
      path: "#hero_banner_element",

      /** Set onReady function to render personalized content on the page.
                Define any custom logic here */
      onReady: (content) => {
        document.querySelector("#hero_banner_element").innerHTML = content;
      },

      /** Optionally revert content to its original state. */
      onRevert: () => {
        document.querySelector("#hero_banner_element").innerHTML = "";
      },
    },
  );
</script>
```

### Example: Personalization Content Handler React Component

Here's an example that demonstrates how to implement a custom content handler component in React. This component registers itself as a content zone handler and manages the rendering of personalized content:

```jsx
import React, { useEffect, useState } from "react";

export const PersonalizationContentHandler = ({ children, contentZoneName, contentZoneLabel }) => {
  /** Define state variable for Personalized Content */
  const [personalizedContent, setPersonalizedContent] = useState(undefined);
  /** Define state variable for your component's elementId the unique CSS selector */
  const [elementId, setElementId] = useState(undefined);
  /** Initialize the component */
  useEffect(() => {
    /** Generate elementId for the unique CSS selector */
    setElementId(`__sf_personalization_contentzonehandler_${contentZoneName}`);
    /** Register Content Zone Handler */
    window.SalesforceInteractions.Personalization.Config.ContentZoneHandler.set(
      /** Use content zone name from an attribute of the component */
      contentZoneName,
      {
        /** Use content zone label from an attribute of the component */
        label: contentZoneLabel,
        /** Generate a unique CSS selector for the component based on the generated elementId */
        path: `#${elementId}`,
        /** Set onReady function. 'handleReady' function is defined below */
        onReady: handleReady,
        /** Set onRevert function. */
        onRevert: () => {
          /** Reset the value of the 'personalizedContent' state variable  */
          setPersonalizedContent(undefined);
        },
      },
    );
    return () => {
      /** Deregister content zone handler at cleanup */
      window.SalesforceInteractions.Personalization.Config.ContentZoneHandler.set(contentZoneName, {
        onReady: () => {},
      });
    };
  });
  const handleReady = (content) => {
    /** Assign personalized content returned by Personalization to the 'personalizedContent' state variable */
    setPersonalizedContent(content);
  };
  /** Render personalized content, if available  */
  /** Content is wrapped with a DIV that has a unique ID attribute */
  if (personalizedContent) {
    return <div id={elementId} dangerouslySetInnerHTML={{ __html: personalizedContent }} />;
  } else {
    /** Render original content if personalized content is not available  */
    /** Content is wrapped with a DIV that has a unique ID attribute */
    return <div id={elementId}>{children}</div>;
  }
};
```

Here's how you can use the custom content handler component in your application.

```jsx
<PersonalizationContentHandler contentZoneName="ProductRecs" contentZoneLabel="Product Recs">
  <h1>Non-personalized content</h1>
  <p>This content will be replaced with Personalized Content</p>
</PersonalizationContentHandler>
```

## Best Practices

- Each content zone handler must have a unique, machine-friendly name.
- Implement `onRevert` for proper WPM preview/cancel support.
- Use `path` for simple highlight scenarios; use `onHighlight` for advanced or Shadow DOM cases.
- The `onReady` callback must render the personalized content. If not set, show the original children.
- Unregister or reset handlers on component unmount if needed.
- The `label` property makes the handler user-friendly in WPM.

## Troubleshooting

- If personalized content disappears, ensure you are not manipulating the DOM outside React.
- If preview cancel in WPM does not work, implement `onRevert`.
- If WPM cannot highlight your zone, check your `path` or implement `onHighlight`.

## See Also

- [Personalize Web Experiences](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-web-experiences.md)
- [Integrate the Salesforce Interactions SDK](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.md)
- [Example Sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/example-sitemap.md)
