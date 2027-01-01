---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4c05040e0abba997a03676153bf3adc8b458bc4f77672f25043bb148b265916
title: Progressive Rendering Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_prioritization_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_prioritization_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdfcab603ce8d8fa05feaf3a2cf40cc30d626064c548b692ed0c9145dc5081b5
description: Here are some guidelines for how to get the most out of Progressive Rendering.
products:
  - Experiences
release: "264"
---
# Progressive Rendering Guidelines

Here are some guidelines for how to get the most out of Progressive Rendering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## When is the best time to Progressive Rendering?

Not all Experience Cloud sites require this powerful feature, so don’t rush to use it. However, when you need it, you really need it.

Progressive Rendering is designed to help improve the performance of your page by fetching and rendering page components in a parallel and prioritized manner. If you notice that your site pages take a long time to load before you see the components rendered on the screen, then progressive rendering can help improve your experience.

Use the Page Optimizer tool to determine if Progressive Rendering is a good choice for your site pages and to get suggestions on how to prioritize your components. It can also help you evaluate the performance impact of your configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Page Optimizer is available as a [Chrome extension](https://chrome.google.com/webstore/detail/salesforce-community-page/alkcnclapbnefkodhbkpifdkceldogka). You can read more about the tool in its [documentation](https://salesforce.quip.com/eXICApPXVIaN).

Finding the right configuration that works best for you both in terms of performance and user experience can take a few iterations of configuration and testing.

## Which components are good candidates for prioritization?

Generally, it’s probably best to have a few small (but important) components in the **Highest** group. However, trial and error testing and in-depth performance analysis are the best routes to figuring out how to best optimize your pages.

## What happens while Progressive Rendering is doing its thing?

Your page layout is roughly rendered and then components are added in order of decreasing priority. Generally, this type of rendering doesn’t cause any visual issues. However, sometimes components rearrange as the page displays, depending on which components you prioritized and how quickly it loads. That’s another good reason to test, test, and retest when you decide to take advantage of this advanced feature.

## When is the best time to revisit your priority settings?

After priorities are set, adding, deleting, or duplicating a component or changing themes or layouts potentially invalidates your currently set priorities. Any changes require you to review the display order to ensure it’s still effective.

## Test, test, test

Always test your pages after you change your priority settings. We made it easy to test the page with and without Progressive Rendering enabled. If you turn off the feature, your component priority settings are remembered, and they’re reapplied when you turn it back on.

#### See Also

- [Prioritize Component Display Order with Progressive Rendering](https://help.salesforce.com/s/articleView?id=experience.community_builder_prioritization_howto.htm&release=264.0.0&type=5 "Quickly set the display order of components on your Experience Builder pages with Progressive Rendering. By carefully optimizing how your pages display, you can enhance the experience of your site and better engage your community.")
- [Salesforce Community Page Optimizer analyzer](https://salesforce.quip.com/eXICApPXVIaN)