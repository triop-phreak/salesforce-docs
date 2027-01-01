---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcfd38411ce1ba17d8a10865fb51396d5f47b01c472adaf8dc16b62907d6d2d9
title: Configuration Fields for Target Categories and Probe Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_target_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_target_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9ec1bf338a72a3b9bf4dd0130bd99a46289a104adaa7db18def64965230b339
description: Understand the configuration fields that define each agentless discovery target type. Identify which fields appear dynamically for different target category and probe types in the Configure Scan Target Details page so that you can configure discovery targets accurately.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configuration Fields for Target Categories and Probe Types

Understand the configuration fields that define each agentless discovery target type. Identify which fields appear dynamically for different target category and probe types in the Configure Scan Target Details page so that you can configure discovery targets accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

## Network Scans

Perform deep host scans of physical and virtual hosts across various operating systems and networking devices. The available probe types are deep host scan (WMIC, SSH, SNMP) and deep host scan (SSH, SNMP, PowerShell).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49733e75">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49733e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e75 ">Discovery Application</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e78 ">Discovery application installed on a Windows host that executes the scan.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e75 ">Network Configuration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e78 ">Option that defines whether to scan by IP range or hostname.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e75 ">Included IP Range</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e78 ">IP addresses or subnets included in the scan scope.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e75 ">Excluded IP Range</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e78 ">IP addresses or subnets excluded from the scan.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e75 ">Available Credentials / Selected Credentials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e78 ">
              <p>Credentials used to authenticate access to systems in the defined scan range. </p>
              <p>To
                select credentials for authentication, move them from the Available Credentials column to
                the Selected Credentials column. To define the sequence in which the credentials are used
                for authentication, reorder them in the Selected Credentials column using the up and down
                arrows. </p>
              <p style="margin-bottom:0;">For more information on how to create new credentials, see <a href="https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_create_cred.htm&amp;release=264.0.0&amp;type=5" title="Use discovery credentials to securely connect to systems and collect data during agentless scans. Credentials authenticate access to devices, applications, and cloud environments without manual sign-in. Create and manage credentials for supported types such as Windows, SSH, SNMP, or AWS to ensure accurate and authorized discovery results.">Create Discovery Credentials for Secure Scanning</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Cloud, Virtualization, and Infrastructure

**AWS Cloud Discovery**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49733e162">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49733e165">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e162 ">AWS Credentials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e165 ">Credentials that authenticate with the AWS account.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e162 ">AWS Resources</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e165 ">
              <p>AWS components included in the discovery scan. The resources include:</p>
              <ul>
                <li>AWS EC2 Instance</li>

                <li>AWS EBS</li>

                <li>AWS AMI</li>

                <li>AWS Snapshot</li>

                <li>AWS Security Group</li>

                <li> AWS VPC</li>

                <li>AWS Load Balancer</li>

                <li>AWS Network ACLs</li>

                <li>AWS Auto Scaling</li>

                <li>AWS Nat Gateways</li>

                <li>AWS Databases and Clusters</li>

                <li>AWS S3</li>

                <li>AWS DynamoDB</li>

                <li>AWS ECR</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e162 ">Add Credentials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e165 ">Option to create new AWS credentials directly from the Configure Scan Target
              Details.</td>

          </tr>
        </tbody>
      </table>

**vCenter Scans**

 
| Field | Description |
| --- | --- |
| vCenter Credentials | Credentials that authenticate with the vCenter environment. |
| Included IP Range | IP addresses or subnets of the ESXi hosts included in the scan. |
| Excluded IP Range | IP addresses or subnets of the ESXi hosts to be excluded from the scan. |

**Azure Cloud Discovery**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49733e316">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49733e319">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e316 ">Azure Credentials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e319 ">Credentials that authenticate with the Azure account.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e316 ">Azure Resources</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e319 ">
              <p>Azure resources included in the discovery scan. The list of resources include:</p>
              <ul>
                <li>Virtual Machine</li>

                <li>Virtual Machine ScaleSets</li>

                <li>Network Security Group</li>

                <li>Application Gateway</li>

                <li>App Services</li>

                <li>SQl Servers</li>

                <li>Virtual Network</li>

                <li>SQL Managed Instance</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e316 ">Add Credentials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49733e319 ">Option to create new Azure credentials directly from the Configure Scan Target
              Details.</td>

          </tr>
        </tbody>
      </table>

## Prescan and Utilities

**Host Ping**

 
| Field | Description |
| --- | --- |
| Included IP Range | Included IP Range IP addresses or subnets used to test network reachability before running full scans. |
| Excluded IP Range | IP addresses or subnets excluded from prescan validation. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important For IP ranges, you can add up to 1024 IPs per scan. Enter individual IPs, IP ranges, or subnets in CIDR format. See the following examples:

- 192.168.1.1 (single IP)
- 192.168.1.4,192.168.2.4 (comma-separated IPs)
- 192.168.1.4-5,9 (IP range in same subnet)
- 192.168.4.0/22 (single subnet)
- 192.168.0.0/23 192.168.1.1 (mix of subnet and IP)