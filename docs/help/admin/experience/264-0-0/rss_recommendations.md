---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f25b08618f827386801c05c988844ea7bb90474928b5b8e2cd3610737af2e7
title: Recommendations Carousel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e86d6b28ccc3992b29d9e6741e79997c031165fffc0d8884fa0fe384dc6d4a6
description: The Recommendations Carousel component displays the custom recommendations and system-generated topic recommendations for your Experience Cloud site.
products:
  - Experiences
release: "264"
---
# Recommendations Carousel

The Recommendations Carousel component displays the custom recommendations and system-generated topic recommendations for your Experience Cloud site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- For a more updated content targeting experience, we suggest using the [CMS Collection](https://help.salesforce.com/s/articleView?id=experience.rss_cms_collection.htm&release=264.0.0&type=5 "Add a CMS Collection to your Aura site using the CMS Collection component in Experience Builder. If you created a collection in your Content Management Workspace, you can customize the layout on your site page. If you don’t have a collection yet, you can still add the component as a placeholder on your page.") component with [personalization audiences](https://help.salesforce.com/articleView?id=community_builder_page_visibilty_overview.htm&type=5&language=en_US).
- Before Winter ’18, this component was named Recommendations.

The Recommendations Carousel component appears on the page when a recommendation is available.

1. Select the **Recommendations Carousel** component.
2. In the property editor, configure the properties for the component:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16815e72">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16815e75">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d16815e72 ">
                  <samp class="parmname">Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d16815e75 ">Enter a title for the component. The default text is
                  <kbd>Recommended</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d16815e72 ">
                  <samp class="parmname">Recommendation Channel</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d16815e75 ">
                  <p>Choose the recommendation channel. The default is <kbd>Default
                      Channel</kbd>. To display recommendations that you created in a custom
                    channel, choose that channel.</p>
                  <p style="margin-bottom:0;">Use these channel values; you can’t rename or
                    create other channels.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    So that users don’t see the same recommendations all the time, Salesforce periodically removes and brings back custom recommendations that haven’t been accepted or dismissed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Recommendations Carousel component:

![Recommendations Carousel component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/recs_element.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")
- [Customize Recommendations in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_recs.htm&release=264.0.0&type=5 "Create recommendations to drive engagement for your Experience Cloud site, encouraging users to watch videos, take trainings, and more. Target specific audiences and use channels to specify locations for the recommendations.")