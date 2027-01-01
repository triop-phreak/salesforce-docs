---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 322a750b72cf2fcc20fe9a1689448753262784c227c4f8262171d345dcee8cec
title: Feed Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_feed_publisher.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_feed_publisher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d9342f674dcfec9ad6a5ebf0f37ba0b11ee65aa7d0b06118707dba61fba66ad
description: The Feed Publisher component lets customers create rich text posts on records, groups, topics, and profiles, and attach files from any of their devices. It also supports multiple file attachments, inline images, and rich link previews. The Feed Publisher component isn’t supported for articles.
products:
  - Experiences
release: "264"
---
# Feed Publisher

The Feed Publisher component lets customers create rich text posts on records, groups, topics, and profiles, and attach files from any of their devices. It also supports multiple file attachments, inline images, and rich link previews. The Feed Publisher component isn’t supported for articles.

The Feed Publisher offers a way to add content to a site feed. It works together with the Feed and Feed Compact components. When site members create posts using the Feed Publisher, the posts are displayed in the related Feed or Feed Compact component on the page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The way the Feed Publisher component appears in Experience Builder mobile preview mode can differ from the way it appears in display mode. For example, let’s say in Setup an admin adds actions to the global publisher layout. They add New Task, New Event, and Log a Call. Those actions appear in preview mode for both the desktop and mobile views of the publisher. But, after you publish your changes, the actions appear only in the desktop view, not in the mobile view. Only the Post action is available in both views.

By default, the Feed Publisher lets users attach any supported file type up to 2 GB per file. For best performance, inline images up to 25 MB per image are recommended. Inline images over 25 MB appear at full size, and can be slow to load.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Copying inline images from external sources and pasting them into the text editor isn’t supported.

1. Select the **Feed Publisher** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55262e64">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55262e67">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55262e64 ">
                  <samp class="parmname">Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d55262e67 ">
                  <p>Select the type of feed publisher you want to place on
                    your page. To use global publisher actions defined in your
                    Salesforce organization, choose Global. To use an
                    object-specific publisher layout, choose Record.</p>
                  <p style="margin-bottom:0;">For
                    example, use Record if you want to add the publisher to
                    a custom group detail page. Use the publisher actions
                    that are included in the group publisher layout for your
                    org.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55262e64 ">
                  <samp class="parmname">Record ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d55262e67 ">The feed item ID. Typically, this field is automatically
                  populated with the record ID when the page loads. Leave this
                  field blank if you pick the Global feed publisher
                  type.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55262e64 ">
                  <samp class="parmname">Publisher Layout Design</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d55262e67 ">Choose if you want to see the wide or narrow feed
                  publisher layout design.</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Feed Publisher component, wide layout

![Image of the Feed Publisher in a community.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/feed_publisher_component.png)

Example: Sample Feed Publisher component, narrow layout

![Feed Publisher component, narrow layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/publisher_feed_narrow.png)

Example: Sample feed post with inline image

![Inline image in feed post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/publisher_feed_inline_image.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")