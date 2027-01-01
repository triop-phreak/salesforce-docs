---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 667f7ca4cd20f89a94e322d6a1b2e558f6a490086d671d68ab309d5ff180c62e
title: CRM Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_wave_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_wave_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18550bdb113779cf73f588393beaedad7a4980789a393b246f9b7a69183cf7e0
description: Use the CRM Analytics Dashboard component to add CRM Analytics to your site's pages.
products:
  - Experiences
release: "264"
---
# CRM Analytics Dashboard

Use the CRM Analytics Dashboard component to add CRM Analytics to your site's pages.

1. Select the **CRM Analytics Dashboard** component in the page you’re configuring.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26353e52">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26353e55">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Dashboard</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Select an available dashboard from the dropdown list. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Height</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Specify the height of the dashboard, in pixels. The default is 300.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Filter</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">
                  <p>Add selections or filters to apply to the dashboard when it appears on the
                    page at runtime. You can filter dataset fields by variables or specified values.
                    For filtering on dimensions, use this syntax:
                  </p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">{'datasets' : {'dataset1': [ {'fields': ['field1'], 'selection': ['$value1', '$value2']}, {'fields': ['field2'], 'filter': { 'operator': 'operator1', 'values': ['$value3', '$value4']}}]}}</code></pre>
                  <p>For
                    filtering on measures, use this syntax:
                  </p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">{'datasets' : {'dataset1': [ {'fields': ['field1'], 'selection': ['$value1', '$value2']}, {'fields': ['field2'], 'filter': { 'operator': 'operator1', 'values': [[$value3]]}}]}}</code></pre>
                  <p><code>datasets</code> takes dataset system names which are
                    found in the left panel of the edit page for a dataset. (If your org has
                    namespaces, include the namespace prefix and two underscores before the
                    dataset system name.)</p>
                  <p><code>fields</code> takes
                    dimensions or measures in the dataset. To find the names, click the Explore
                    icon to open the widget, select Show SAQL from the Options menu.
                  </p>
                  <p><code>values</code> can be specific values or
                    fields in a Salesforce object To find the name of a field, go to Setup, locate
                    the object you want, and select Fields. Use the Field Name (also known as the
                    API name). For custom fields, use the name with "__c" at the end. </p>
                  <p>With
                    the <code>selection</code> option, the dashboard is
                    shown with all its data, and the specified dimension values are highlighted.
                    The selection option can be used alone or with the filter option. Selection
                    takes dimension values only. To use this option, the dashboard must include a
                    list, date, or toggle widget that groups by the specified dimension.
                  </p>
                  <p>With the <code>filter</code> option, the
                    dashboard is shown with only filtered data. The filter option can be used
                    alone or with the selection option. Filter takes dimension or measure values.
                  </p>
                  <p style="margin-bottom:0;">Use <code>operator</code> with the filter option.
                    Supported operators for dimensions: in; not in; matches Supported operators
                    for measures: = ; &gt;= ; &gt; ; &lt;= ; &lt;. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Show Sharing Icon</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Add the Share icon on the dashboard. When this option is selected, users
                  can click the icon to open the Share dialog, where they can post to Chatter and
                  download images and data. To show the Share icon, the minimum dashboard height
                  is 612 pixels. Default is false.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Show Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Control the visibility of the dashboard title. When this option is
                  selected, the dashboard’s title appears above the dashboard. Default is
                  true.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Show Header</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Control the visibility of the dashboard header. When this option is
                  selected, the dashboard is displayed with a header bar that includes the Open in
                  Analytics icon, the date and time that the dashboard’s data was updated, and the
                  dashboard views menu. Note that the header bar also appears if either Show
                  Sharing Icon or Show Title is selected.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Open Links in New Windows</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Specify where links from the dashboard to other assets are opened. When
                  this option is selected, links open in new windows. When this option isn’t
                  selected, links open in the same window. Default is true.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e52 ">
                  <samp class="parmname">Hide On Error</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26353e55 ">Control whether or not users see a dashboard that has an error. When this
                  option is selected, if the dashboard has an error, it won’t appear on the page.
                  When this option isn’t selected, the dashboard appears but doesn’t show any
                  data. An error can occur when a user doesn't have access to the dashboard or it
                  has been deleted. Default is false.</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example CRM Analytics Dashboard component:

![CRM Analytics Dashboard component in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/bi_communities_experience_builder_component.png)