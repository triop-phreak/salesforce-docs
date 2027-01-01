---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b94bb2a01daf4a749cbab551391007a72dfa12048dd57bf5adb4ddd2536c9bb5
title: Flexcard Chart Element Aspect Ratio (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcard_chart_element_aspect_ratio.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_chart_element_aspect_ratio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8174fa642957c84182384b9bd941ad2e7d492b55a77d16735b2bed4a05af1c19
description: For the managed package runtime, you can adjust the proportions of a Chart element with the Aspect Ratio, Maintain Aspect Ratio, and Chart Height features in the Flexcard Designer. Set the Aspect Ratio to adjust height relative to the width. Set fixed proportions. Or, override the aspect ratio and set a fixed height.
products:
  - Omnistudio
release: "264"
---
# Flexcard Chart Element Aspect Ratio (Managed Package)

For the managed package runtime, you can adjust the proportions of a Chart element with the Aspect Ratio, Maintain Aspect Ratio, and Chart Height features in the Flexcard Designer. Set the Aspect Ratio to adjust height relative to the width. Set fixed proportions. Or, override the aspect ratio and set a fixed height.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The Aspect Ratio is the chart's width to height ratio. By default, the aspect ratio is 1, such as 1:1. The chart width is always the maximum width available given the number of columns it spans on the 12-column grid of the canvas in the designer. The height is proportionate to the chart's width. Adjusting the ratio adjusts the height.

![FlexCard Chart element aspect ratio default](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_chart_element_aspect_ratio_default.png)

To make the chart shorter, given the width of the element, increase the number of the Aspect Ratio. For example, if the ratio is at the default 1, enter 2 to make the height about half the default height. In other words, if the original width and height of a 7 column Chart element are 600px and 300px, and the aspect ratio is 2 then the height is 150px, and the width remains the same.

![FlexCard Chart element aspect ratio property](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_chart_element_aspect_ratio_2.png)

To set fixed proportions, you can enable the Maintain Aspect Ratio feature. When this feature is enabled, given the width, the height becomes exactly X times the width. For example, if the Aspect Ratio is 1, the width and height are exactly the same so that your chart is a square. If the Aspect Ratio is 2, the height is half of the width. In other words, if the width of a 7-column Chart element is 600px, and the aspect ratio is 2, then the height is 300px.

![FlexCard Chart element aspect ratio maintained](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_chart_element_aspect_ratio_maintained.png)

To override the Aspect Ratio, manually set the height for your chart with the Chart Height feature. This feature is visible when Maintain Aspect Ratio is disabled. The height is in pixels, such as 300px.

![FlexCard Chart element aspect ratio disabled height set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_chart_element_aspect_ratio_disabled_height_set.png)

Here is a summary of how width and height are determined with each feature:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247814e99">
            <p style="margin-bottom:0;">Feature</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247814e105">
            <p style="margin-bottom:0;">Width</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247814e111">
            <p style="margin-bottom:0;">Height</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247814e117">
            <p style="margin-bottom:0;">Examples</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e99 ">
            <p style="margin-bottom:0;">Aspect Ratio</p>
          </td>

          <td data-label="Width" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e105 ">
            <p style="margin-bottom:0;">Full width of the element container (as determined by the number of columns the element occupies on the canvas in the designer)</p>
          </td>

          <td data-label="Height" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e111 ">
            <p style="margin-bottom:0;">X-times the default height. X is determined by the ratio entered.</p>
          </td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e117 ">
            <ul>
              <li>
                <p><kbd>1</kbd> = Default width (full width of the space the element occupies on the canvas) and proportionate height</p>
              </li>

              <li>
                <p><kbd>2</kbd> = Default width, and about half the default height</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e99 ">
            <p style="margin-bottom:0;">Maintain Apect Ratio</p>
          </td>

          <td data-label="Width" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e105 ">
            <p style="margin-bottom:0;">Full width of the element container (as determined by the number of columns the element occupies on the canvas in the designer)</p>
          </td>

          <td data-label="Height" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e111 ">
            <p style="margin-bottom:0;">X-times the width. X is determined by the ratio entered.</p>
          </td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e117 ">
            <ul>
              <li>
                <p>If Aspect Ratio is 1, the width and height are the same.</p>
              </li>

              <li>
                <p>If Aspect Ratio is 2, the height is half the width.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e99 ">
            <p style="margin-bottom:0;">Chart Height</p>
          </td>

          <td data-label="Width" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e105 ">
            <p style="margin-bottom:0;">Full width of the element container (as determined by the number of columns the element occupies on the canvas in the designer)</p>
          </td>

          <td data-label="Height" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e111 ">
            <p style="margin-bottom:0;">The number, in pixels, entered in this field.</p>
          </td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d247814e117 ">
            <p style="margin-bottom:0;"><kbd>300</kbd>, or <kbd>300px</kbd>.</p>
          </td>

        </tr>
      </tbody>
    </table>