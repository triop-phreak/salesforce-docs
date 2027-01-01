---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f74dc0e95b0502a92ed54649a00b8f71af433f8288db8c0a460ac6ae0d22d38b
title: Accessibility in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences-accessibility.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-accessibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae9606e87a80bf77f065aeabd1ac391c0e8bf0014a484a11e9236640b0279219
products:
  - Experiences
---

# Accessibility in LWR Sites

LWR sites in Experience Cloud include several important accessibility features and best practices, such as screen reader support and F6 navigation.

## F6 Navigation

F6 navigation makes it easier to navigate a webpage with a keyboard or a screen reader. Unlike using the Tab key, which can take several keystrokes to reach a specific element, pressing F6 lets users first navigate between different regions. Then users can use the Tab key to home in on components within that region.

The major sections of the out-of-the-box Header and Footer theme layout component are enabled for F6 navigation. To enable F6 navigation for regions in your custom theme layouts, see [Create Custom Layout Components](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/get-started/get-started-layout.md).

## Screen Reader Support

LWR sites run in a single page application (SPA), which is a web app that loads a single HTML page. Page updates are handled by JavaScript that modifies the Document Object Model (DOM) to simulate navigation, which can cause issues for screen readers.

So we provide screen readers with the information to properly recognize SPA navigation. Upon navigation, the title of the page is announced via an ARIA-Live region. If the theme layout stays the same, the user’s focus is returned to the content area. If the theme layout changes, the user’s focus is returned to the top of the page.

