---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e34f98d1c78003c83998de8e4d2754de44804d7f03044b575559834a2032c40
title: Personalization IP Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_personalization_ip_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_personalization_ip_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0581b8dfbde206c7949d76d2392116e4438dcfd9adde45ea51ba64f568a2644
description: Marketing Cloud Personalization uses several IP addresses that you can flag to allow access for security reasons, or to exclude from data consumption tracking.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Personalization IP Addresses

Marketing Cloud Personalization uses several IP addresses that you can flag to allow access for security reasons, or to exclude from data consumption tracking.

## Regional IP Addresses

These addresses are critical for networking security. They're listed by instance and grouped by region.

To find the instance assigned to your Personalization account, log in to Personalization and select **Gears** | **Gears**. View the URL, which is in the following format: https://\[account\].\[instance\].evergage.com....

Required gateway to all regions: 52.44.37.68

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.038461538461537%">
          <col style="width:28.846153846153843%">
          <col style="width:47.11538461538461%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68057e51">Region</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68057e53">Locale</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68057e55">IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Region" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d68057e51 ">AMER</td>
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">US-1</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>52.44.37.68</li>
                <li>50.17.91.227</li>
                <li>3.226.128.100</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">US-4</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>34.213.58.227</li>
                <li>35.84.96.111</li>
                <li>52.39.7.247</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">US-5</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>3.135.96.57</li>
                <li>18.118.67.65</li>
                <li>3.140.55.33</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">US-6</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>50.16.30.195</li>
                <li>34.235.184.186</li>
                <li>3.230.198.141</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">US-7</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>35.161.65.240</li>
                <li>44.241.46.26</li>
                <li>54.189.170.51</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e51 ">EU</td>
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">Germany-2</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>35.157.44.84</li>
                <li>3.64.243.252</li>
                <li>18.197.87.55</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e51 ">APAC</td>
            <td data-label="Locale" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e53 ">Australia-3</td>
            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e55 ">
              <ul>
                <li>13.238.166.225</li>
                <li>3.105.158.106</li>
                <li>54.153.196.195</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## CDN IP Addresses

These addresses are important if you use Open-Time Email campaigns and promotions that contain images hosted by Personalization.

- 151.101.0.114
- 151.101.64.114
- 151.101.128.114
- 151.101.192.114

## Personalization SFTP IP Addresses

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:38.46153846153846%">
          <col style="width:61.53846153846154%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68057e183">Locale URL</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68057e186">IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.us-1.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>54.161.29.212</li>

                <li>54.87.171.233</li>

                <li>3.220.105.107</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.germany-2.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>3.122.158.135</li>

                <li>18.158.66.119</li>

                <li>18.158.9.206</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.australia-3.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>13.54.148.35</li>

                <li>13.239.155.211</li>

                <li>13.236.138.97</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.us-4.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>35.162.113.7</li>

                <li>52.12.135.212</li>

                <li>44.242.77.101</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.us-5.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>3.13.200.48</li>

                <li>3.21.191.203</li>

                <li>18.220.107.41</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.us-6.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>44.196.186.25</li>

                <li>35.169.173.190</li>

                <li>54.157.0.47</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Locale URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e183 ">sftp.us-7.evergage.com</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d68057e186 ">
              <ul>
                <li>44.225.82.228</li>

                <li>52.43.142.115</li>

                <li>44.238.121.76</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>