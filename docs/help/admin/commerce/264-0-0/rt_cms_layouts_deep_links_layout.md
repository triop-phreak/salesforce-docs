---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a47c239a29a31bc88989f740d0298ed6c14f5458a5b2a4652eda008e0c2ee60
title: Layout Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 612cb861dad5051565296dba6568c6d83f57fa63f69200ed5515f5697293b956
description: Explore a detailed list of Point of Sale layout deep links, each with a clear description and supported context. Links include features for customer information and general layouts. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations.
products:
  - Commerce
release: "264"
---
# Layout Deep Links

Explore a detailed list of Point of Sale layout deep links, each with a clear description and supported context. Links include features for customer information and general layouts. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d118678e36">Deep Link</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d118678e39">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d118678e42">Supported Context</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d118678e36 ">Get Customer Info Layout</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118678e39 ">
            <p>Retrieves a specified Customer Information layout. The following
              settings can be customized: </p>
            <ul>
              <li><strong>Layout Type</strong> - Select either a specific Layout or <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_layout_groups.htm&amp;release=264.0.0&amp;type=5" title="Layout groups (aka Personalized Layouts) in Point of Sale enable you to tailor app experiences for different user segments, such as gender and loyalty tier, ensuring a more relevant and engaging experience for each customer. By customizing layouts, you can enhance user satisfaction and drive higher engagement and loyalty.">Layout Group</a> to render on the POS
                app.</li>

              <li><strong>Presentation Style</strong> - If using the Clienteling SPI, select
                Push or Modal, and update the Save button action to
                saveProfile.</li>

              <li><strong>Display Title</strong> - Specify the text that should be shown in
                the navbar</li>

              <li><strong>Show Temporarily</strong> - Layout will be shown for the specified
                number of seconds and will then disappear</li>

              <li><strong>Is an Advanced Cart Option Layout Deeplink</strong> - Use this
                option when linking to an Advanced Cart Option layout.</li>

            </ul>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d118678e42 ">"Layouts, Hamburger Menu,"</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d118678e36 ">Layout</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118678e39 ">
            <p>Retrieves a specified layout. The following settings can be
              customized: </p>
            <ul>
              <li><strong>Layout Type </strong>- Select either a specific Layout or<a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_layout_groups.htm&amp;release=264.0.0&amp;type=5" title="Layout groups (aka Personalized Layouts) in Point of Sale enable you to tailor app experiences for different user segments, such as gender and loyalty tier, ensuring a more relevant and engaging experience for each customer. By customizing layouts, you can enhance user satisfaction and drive higher engagement and loyalty.">Layout Group</a> to render on the POS
                app.</li>

              <li><strong>Presentation Style</strong> - Specifies how the layout should be
                transitioned into the current view.</li>

              <li><strong>Display Title</strong> - Specify the text that should be shown in
                the navbar</li>

              <li><strong>Show Temporarily</strong> - Layout will be shown for the specified
                number of seconds and will then disappear</li>

              <li><strong>Is an Advanced Cart Option Layout Deeplink</strong> - Use this
                option when linking to an Advanced Cart Option layout for all
                app versions &lt; 7.14.5. For apps &gt;= 7.14.5 use the Advanced
                Cart Options deep link.</li>

            </ul>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d118678e42 ">"Layouts, Hamburger Menu,"</td>

        </tr>
      </tbody>
    </table>