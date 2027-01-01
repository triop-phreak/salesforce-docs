---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8a2e6d4119444fcbe3c1b2b1bd55e8ca7d3c45fa69d08807f15e2e00f604816
title: Manage Members Section
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_manage_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_manage_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df51f50bb9db6818c52807184d9767a6f3d9c82220c3a20c70629ed256fef909
description: The Manage Members Section component allows you to search for and add members to your group from an Experience Cloud site. Search results update dynamically as you type.
products:
  - Experiences
release: "264"
---
# Manage Members Section

The Manage Members Section component allows you to search for and add members to your group from an Experience Cloud site. Search results update dynamically as you type.

1. Select the **Manage Members Section** component.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55925e55">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55925e58">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55925e55 ">
                  <samp class="parmname">Group ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d55925e58 ">
                  <p>Enter a group ID. To find a specific group ID, navigate to the
                    group home page and copy the ID from the URL. The ID is a string of numbers and
                    letters.</p>
                  <p> Group URL format example:
                    <samp class="filepath">https://<var>MyDomainName</var>.my.site.com/<var>siteName</var>/s/group/0F7A0000000DZXiNQO/<var>groupName</var></samp>
                  </p>
                  <p style="margin-bottom:0;">For
                    this URL, the group ID is <var>0F7A0000000DZXiNQO</var>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55925e55 ">
                  <samp class="parmname">Header Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d55925e58 ">Enter header text for your component. The default is
                  <kbd>Manage Members</kbd>.
                </td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Manage Members Section component:

![Manage members component example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_manage_members.png)

![Manage members component showing an example search.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_manage_members_search.png)