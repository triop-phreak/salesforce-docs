---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b89508cd2169231891abb324f000e67681ae56ff709bcb4c2fc6686dbbdf8c1
title: Archive Regions and IP Addresses for Allowlisting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_regions_and_ip_addresses_for_allowlisting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_regions_and_ip_addresses_for_allowlisting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d06eecfb416a9ad8f1d1b4cfa4b7615418c20db1c0e9e3c94aa34eae37c2e3d7
description: Find the AWS data center locations where Archive stores data. To ensure successful connection requests, add the IP addresses for your specific region to your organization's allowlist.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Archive Regions and IP Addresses for Allowlisting

Find the AWS data center locations where Archive stores data. To ensure successful connection requests, add the IP addresses for your specific region to your organization's allowlist.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85317e49">Own Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85317e52">AWS Region Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85317e55">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85317e58">Archive IP Addresses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e49 ">app1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e52 ">us-east-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e55 ">N. Virginia, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e58 ">3.208.161.146, 18.209.216.97, 52.1.80.130, 34.193.199.243</td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e49 ">hipaa1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e52 ">us-east-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e55 ">N. Virginia, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e58 ">3.208.249.4, 52.0.134.234, 18.235.144.247, 34.193.199.243</td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e49 ">usgov2</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e52 ">us-gov-west-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e55 ">Oregon, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e58 ">15.200.132.239, 3.32.119.6, 3.32.105.253, 52.222.56.157</td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e49 ">us2.ogc-ownbackup (Federal Risk and Authorization Management Program
              Authorized)</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e52 ">us-gov-west-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e55 ">North West, US</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e58 ">3.32.93.141/32, 3.30.8.217/32, 52.61.11.209/32, 15.200.15.219/32, 3.30.123.114</td>

          </tr>
          <tr class="">
            <td data-label="Own Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e49 ">ca1</td>

            <td data-label="AWS Region Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e52 ">ca-central-1</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e55 ">Central Region, Canada</td>

            <td data-label="Archive IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d85317e58 ">
              <p style="margin-bottom:0;">52.60.147.26, 15.156.183.237, 3.97.126.104, 3.97.153.26</p>
            </td>

          </tr>
        </tbody>
      </table>

**Europe and The United Kingdom**

   
| Own Region Name | AWS Region Name | Location | Archive IP Addresses |
| --- | --- | --- | --- |
| emea1 | eu-central-1 | Frankfurt, Germany | 52.57.171.186, 35.157.197.161, 52.58.118.47, 3.69.64.14 |
| uk1 | eu-west-2 | London, UK | 35.178.141.95, 18.130.174.209, 3.10.1.76, 52.56.35.139 |

**Singapore**

   
| Own Region Name | AWS Region Name | Location | Archive IP Addresses |
| --- | --- | --- | --- |
| sg1 | ap-southeast-1 | Asia Pacific (Singapore) | 52.74.74.165, 18.140.206.238, 54.254.115.16, 13.251.218.171 |

**Australia**

   
| Own Region Name | AWS Region Name | Location | Archive IP Addresses |
| --- | --- | --- | --- |
| au1 | ap-southeast-2 | Sydney, Australia | 54.79.91.194, 3.104.161.68, 13.55.207.198, 52.64.207.106 |