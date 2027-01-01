---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e97b0b216e1dd596352d48b94af8c819cee1ab3dbdb88808887ce182e0ab52d
title: Create the Integration Procedure with the HTTP Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_with_the_http_action_53207.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_http_action_53207.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f6e5bb35d4018607d495d8658946645ec809bd5aaef533357cd81713cf2fe23
description: After you configure NASA as a Remote Site and get a NASA API key, you can create and run the example Integration Procedure, which retrieves the astronomy picture of the day.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure with the HTTP Action

After you configure NASA as a Remote Site and get a NASA API key, you can create and run the example Integration Procedure, which retrieves the astronomy picture of the day.

1. Add an HTTP Action component.
2. Configure the HTTP Action component with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13323e49">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13323e55">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e49 ">
                  <p style="margin-bottom:0;">HTTP Path</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e55 ">
                  <a href="https://api.nasa.gov/planetary/apod" target="_blank">https://api.nasa.gov/planetary/apod</a>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e49 ">
                  <p style="margin-bottom:0;">HTTP Method</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e55 ">
                  <code>GET</code>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e49 ">
                  <p style="margin-bottom:0;">REST OPTIONS: Add Parameter</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e55 "><a name="os_create_the_integration_procedure_with_the_http_action_53207__ul_el2_vxz_gcc"><!-- --></a>
                  <ul id="os_create_the_integration_procedure_with_the_http_action_53207__ul_el2_vxz_gcc">
                    <li>Key: <code>api_key</code></li>

                    <li>Value: <code>%ApiKey%</code></li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Add a Response Action component into the Structure panel below the HTTP Action, and configure it with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13323e141">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13323e147">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e141 ">
                  <p style="margin-bottom:0;">Send JSON Path</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e147 ">
                  <code>HTTPAction1</code>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e141 ">
                  <p style="margin-bottom:0;">Send JSON Node</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13323e147 ">
                  <code>PictureInfo</code>
                </td>

              </tr>
            </tbody>
          </table>
4. Edit the input JSON, adding the key `ApiKey` and your API key as the value.
5. Click **Execute**. The output is similar to this example:
    
    ```
    {
      "PictureInfo": {
        "url": "https://apod.nasa.gov/apod/image/2006/Eclipse-under-bamboos1024c.jpg",
        "title": "Eclipse under the Bamboo",
        "service_version": "v1",
        "media_type": "image",
        "hdurl": "https://apod.nasa.gov/apod/image/2006/Eclipse-under-bamboos.jpg",
        "explanation": "Want to watch a solar eclipse safely? Try looking down instead of up, though you might discover you have a plethora of images to choose from. For example, during the June 21st solar eclipse this confusing display appeared under a shady bamboo grove in Pune, India. Small gaps between close knit leaves on the tall plants effectively created a network of randomly placed pinholes. Each one projected a separate image of the eclipsed Sun. The snapshot was taken close to the time of maximum eclipse in Pune when the Moon covered about 60 percent of the Sun's diameter. But an annular eclipse, the Moon in silhouette completely surrounded by a bright solar disk at maximum, could be seen along a narrow path where the Moon's dark shadow crossed central Africa, south Asia, and Ch",
        "date": "2020-06-26",
        "copyright": "Somak Raychaudhury"
      }
    }
    ```
6. (Optional) Paste the `url` or `hdurl` value into your browser and view the picture.