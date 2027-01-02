---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03403c77396510524211458b9f39c4ba93298a0fce4d6884add2f9fa7c518b1f
title: Build Data Views for Accessibility
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac887ddf5980c2e487872f60ce8e88f01d5e5cba54eabb6a1dce70355d9a318c
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build Data Views for Accessibility

You can use Tableau to create dashboards that conform to the Web Content Accessibility guidelines (WCAG 2.2 AA). This is useful if you want to make your dashboards accessible to as many people as possible, or if your work is subject to [US Section 508](https://www.section508.gov/) requirements or other accessibility-related laws and regulations. This includes building views that are accessible to users who use screen readers, Braille keyboards, keyboard-only navigation and so on.

## View controls that support accessibility

You can use Tableau Desktop to create an accessible view that includes elements that align with Web Content Accessibility guidelines (WCAG 2.2 AA), and then publish and embed that view in a web page that similarly aligns with WCAG 2.2 AA.

The example below shows a view with a scatter plot chart and includes various elements that improve accessibility. For more details, see [Best Practices for Designing Accessible Views](https://help.tableau.com/v0.0/public/desktop/en-gb/accessibility_best_practice.htm) and [Author Views for Accessibility](https://help.tableau.com/v0.0/public/desktop/en-gb/accessibility_create_view.htm).

![Scatter plot chart with callouts of accessible elements numbered 1–8](/tableau/next/en-gb/public/desktop/en-gb/Img/accessibility_callout1.png)  
Title (1), single and multi-value filters (2), categorical legends (3), captions (4), tabs (5), alt text for vizzes (6), Colour Blind palette (7), View Data window (8).  

**Note:** The colour blind palette can help you select colours that can be recognised by users with visual impairments. When you assign colours to different dimension values make sure that they provide enough contrast and aren't too close to each other on the light-dark spectrum.

## Additional support for accessible views

In addition to the controls shown in the illustration, Tableau also supports the following features to help you create accessible views:

- Keyboard navigation
- Programmatic context for assistive technologies (using ARIA roles)
- A text equivalent for charts and visualisations
- Compliance with contrast standards
- Alt text for visualisations (Tableau Cloud version 23.2 and later)

## Additional resources

The following external resources can help you when designing your views for accessibility.

- [Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Colour Contrast Tips and Tools](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Colour Contrast Analyser](https://www.paciellogroup.com/resources/contrastanalyser/)

**Disclaimer:** Although we make every effort to ensure these links to external websites are accurate, up to date and relevant, Tableau cannot take responsibility for the accuracy or freshness of pages maintained by external providers. Contact the external site for answers to questions regarding its content.

For information, guidelines and examples about how to create accessible views, refer to the following topics in this section.

## Other articles in this section