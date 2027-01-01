---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02e839ea1956ef2a38096503c2da0a0c98e8d7fe7edbac095d978fe1d3f3e6d0
title: Use InstaBrand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_pages_instabrand.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_pages_instabrand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b892e4f617caa0b894b940cc3ebd85dcf37ec71315d787d6d819d8ae217558d6
description: InstaBrand is an AI-powered image analysis tool that automatically generates beautiful, branded dashboard page themes. You can upload an image or choose from a vast catalog of images.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use InstaBrand

InstaBrand is an AI-powered image analysis tool that automatically generates beautiful, branded dashboard page themes. You can upload an image or choose from a vast catalog of images.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d103052e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d103052e38 ">To use InstaBrand </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103052e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note InstaBrand turns on automatically if you apply a theme to your page.

1. Select the page you want to edit.
2. To enter Edit Mode, click the pencil.
3. Select the **Design** tab.
4. Turn on InstaBrand by clicking the **InstaBrand** toggle.
    
    The following options are available in the Branding Assets section:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Logo</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The logo is used in the dashboard page header along with the dashboard page name. To
                  open the Logo Options tab, click the logo. You can link to the logo or upload a file.
                  Images must be under 50 MB.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Background Image</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The background image is used as the dashboard page’s background. After you click the
                    background image, these options are available: </p>
                  <ul>
                    <li><strong class="uicontrol">Photos</strong> – In the search box, enter a keyword in the search box
                      and hundreds of images display from the Unsplash library of images. </li>
                    <li><strong class="uicontrol">Link</strong> – Input a link to the logo you want to use as your
                      background image. </li>
                    <li><strong class="uicontrol">Upload File</strong> – Drag and drop a file or browse for the file you
                      want to add as your background image. </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Color Palette</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">To change the colors, select a color palette. InstaBrand automatically identifies
                  the color palettes that exist in the uploaded logo or image. You can fine-tune its colors
                  as you want.</td>

              </tr>
            </tbody>
          </table>
    
    Fine-tune the InstaBrand display setting you want to apply to your dashboard page. These options are dynamic according to the branding assets you set:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Apply Color Palette to Charts</strong></td><td class="slds-cell-wrap">Selecting this checkbox applies the selected color palette to all the charts on the dashboard page. If it isn’t selected, the chart color settings are based on the default or manual settings previously applied to the widget or measurement list.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Override Manual Color Changes</strong></td><td class="slds-cell-wrap">Selecting this checkbox overrides any manual color settings previously applied to the widget’s settings in the Edit mode. This option is only available if you select the Apply Color Palette to Charts option.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Show Logo on Top</strong></td><td class="slds-cell-wrap">Select this checkbox to apply the uploaded logo to the header at the top of the dashboard page. If you clear this checkbox, the logo is hidden, but you can still use its color palette. This option is only available if a logo is uploaded.</td></tr></tbody></table>
5. Save your new theme after you finish configuring it.
6. Save your dashboard page at the top right of the screen.