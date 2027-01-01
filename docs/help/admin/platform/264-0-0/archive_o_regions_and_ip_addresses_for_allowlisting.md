---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e370d58506856fe79f19a9e1f946175af54aeebae101d7a6f187b887cb6b3585
title: Archive Regions and IP Addresses for Allowlisting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_regions_and_ip_addresses_for_allowlisting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_regions_and_ip_addresses_for_allowlisting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f889eafe2f90ba981c9fb4c9691e179ae071faf17f9430185f62194a3f4ffe93
description: Find the AWS and Azure data center locations where Archive stores data. To ensure successful connection requests, add the IP addresses for your specific region to your organization's allowlist.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive Regions and IP Addresses for Allowlisting

Find the AWS and Azure data center locations where Archive stores data. To ensure successful connection requests, add the IP addresses for your specific region to your organization's allowlist.

## AWS Regions for Archive

**North America**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e49">Own Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e52">AWS Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e55">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e58">Archive IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e49 ">app1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e52 ">us-east-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e55 ">N. Virginia, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e58 ">
              <p>3.208.161.146,</p>
              <p>18.209.216.97,</p>
              <p>52.1.80.130</p>
              <p style="margin-bottom:0;">52.204.97.157</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e49 ">hipaa1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e52 ">us-east-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e55 ">N. Virginia, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e58 ">
              <p>3.208.249.4,</p>
              <p>52.0.134.234,</p>
              <p>18.235.144.247</p>
              <p style="margin-bottom:0;">34.193.199.243</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e49 ">usgov2</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e52 ">us-gov-west-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e55 ">Oregon, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e58 ">
              <p>15.200.132.239</p>
              <p>, </p>
              <p>3.32.119.6,</p>
              <p>3.32.105.253</p>
              <p style="margin-bottom:0;">52.222.56.157</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e49 ">us2.ogc-ownbackup (Federal Risk and Authorization Management Program
              Authorized)</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e52 ">us-gov-west-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e55 ">North West, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e58 ">
              <p>3.32.93.141/32,</p>
              <p>3.30.8.217/32,</p>
              <p>
                52.61.11.209/32,</p>
              <p>15.200.15.219/32</p>
              <p style="margin-bottom:0;">3.30.123.114</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e49 ">ca1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e52 ">ca-central-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e55 ">Central Region, Canada</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e58 ">
              <p>52.60.147.26</p>
              <p>15.156.183.237</p>
              <p>3.97.126.104</p>
              <p style="margin-bottom:0;">3.97.153.26</p>
            </td>

          </tr>
        </tbody>
      </table>

**Europe and The United Kingdom**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e203">Own Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e206">AWS Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e209">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e212">Archive IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e203 ">emea1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e206 ">eu-central-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e209 ">Frankfurt, Germany</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e212 ">
              <p>52.57.171.186,</p>
              <p> 35.157.197.161,</p>
              <p>
                52.58.118.47</p>
              <p style="margin-bottom:0;">3.69.64.14</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e203 ">uk1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e206 ">eu-west-2</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e209 ">London, UK</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e212 ">
              <p>35.178.141.95,</p>
              <p>
                18.130.174.209,</p>
              <p>3.10.1.76</p>
              <p style="margin-bottom:0;">52.56.35.139</p>
            </td>

          </tr>
        </tbody>
      </table>

**Singapore**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e288">Own Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e291">AWS Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e294">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e297">Archive IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e288 ">sg1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e291 ">ap-southeast-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e294 ">Asia Pacific (Singapore)</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e297 ">
              <p>52.74.74.165,</p>
              <p>18.140.206.238,</p>
              <p>54.254.115.16</p>
              <p style="margin-bottom:0;">13.251.218.171</p>
            </td>

          </tr>
        </tbody>
      </table>

**Australia**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e350">Own Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e353">AWS Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e356">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e359">Archive IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e350 ">au1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e353 ">ap-southeast-2</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e356 ">Sydney, Australia</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e359 ">
              <p>54.79.91.194,</p>
              <p>3.104.161.68,</p>
              <p>13.55.207.198</p>
              <p style="margin-bottom:0;">52.64.207.106</p>
            </td>

          </tr>
        </tbody>
      </table>

## Azure Regions for Archive

**North America**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e417">Own Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e420">Azure region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e423">location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e426">IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e417 ">hipaa4</td>

            <td data-label="Azure region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e420 ">west-us-2</td>

            <td data-label="location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e423 ">WA,US</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e426 ">
              <p>20.252.32.207,</p>
              <p> 51.143.114.23,</p>
              <p>51.143.114.29,</p>
              <p>
                51.143.114.25</p>
              <p>52.183.114.188</p>
              <p>20.114.8.54</p>
              <p style="margin-bottom:0;">52.158.246.184</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e417 ">ca4</td>

            <td data-label="Azure region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e420 ">ca-central</td>

            <td data-label="location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e423 ">Central Region, Canada</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e426 ">
              <p>20.116.224.83,</p>
              <p>
                4.204.2.204,</p>
              <p>4.204.1.215,</p>
              <p>4.204.2.163</p>
              <p>20.116.105.54</p>
              <p>20.104.204.211</p>
              <p style="margin-bottom:0;">52.228.79.45</p>
            </td>

          </tr>
        </tbody>
      </table>

**Europe and The United Kingdom**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e511"><strong>Own Region Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e515"><strong>Azure Region Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e519"><strong>Location</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e523"><strong>IP Addresses</strong></th>
          </tr>
        </thead>
        <tbody>


          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e511 ">emea4</td>

            <td data-label="Azure Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e515 ">west-europe</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e519 ">Amsterdam, Netherlands</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e523 ">
              <p>20.103.34.139,</p>
              <p>135.236.59.198,</p>
              <p>135.236.59.236,</p>
              <p>
                135.236.60.112</p>
              <p>40.115.2.87</p>
              <p>52.178.40.150</p>
              <p style="margin-bottom:0;">52.136.216.150</p>
            </td>

          </tr>
        </tbody>
      </table>

**Australia**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e581"><strong>Own Region Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e585"><strong>Azure Region Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e589"><strong>Location</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10129e593"><strong>IP Addresses</strong></th>
          </tr>
        </thead>
        <tbody>


          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e581 ">au4</td>

            <td data-label="Azure Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e585 ">australia-east</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e589 ">NSW, Australia</td>

            <td data-label="IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10129e593 ">
              <p>20.92.214.211,</p>
              <p>4.237.226.116,</p>
              <p>4.237.226.108,</p>
              <p>4.237.226.112</p>
              <p>20.213.114.215</p>
              <p>20.248.192.103</p>
              <p style="margin-bottom:0;">13.75.136.181</p>
            </td>

          </tr>
        </tbody>
      </table>