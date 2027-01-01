---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0024ceadbcc6aff3eebccc82c76d1ab25f4a022c028d5b50e974d72caecfe866
title: Recognition Badges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_recognition_badges.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_recognition_badges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 991220292ac5a396b96423ea9bc4fabbc3814be465ffbf126704567f1457829d
description: The Recognition Badges component displays up to three of the most recent badges a user has earned. It also shows the Give Badge button, and a link to view all badges the user has earned.
products:
  - Experiences
release: "264"
---
# Recognition Badges

The Recognition Badges component displays up to three of the most recent badges a user has earned. It also shows the Give Badge button, and a link to view all badges the user has earned.

From the User Profile page in Experience Builder,

1. Add the Recognition Badges component to the User Profile page.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57589e58">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57589e61">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57589e58 ">
                  <samp class="parmname">Id</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d57589e61 ">The system supplies this value. Don’t update this field.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57589e58 ">
                  <samp class="parmname">Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d57589e61 ">Enter a title for the component. The default text is
                  <samp class="parmname">Recognition Badges</samp>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57589e58 ">
                  <samp class="parmname">Button Text</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d57589e61 ">
                  <p>Enter a name for the button that users click to give
                    badges. The default text is
                    <samp class="parmname">Give</samp>.
                  </p>
                  <p style="margin-bottom:0;">The Give button is only available if the
                    <strong class="uicontrol">Give
                      Recognition Badges in Lightning
                      Communities</strong>
                    permission is turned on.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Recognition Badges component

![Badge component displayed on a user profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_badge_component.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")