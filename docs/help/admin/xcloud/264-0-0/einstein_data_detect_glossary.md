---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59bdb28a91b0825e2f5d0b1a07e6a8445c475b1d26cb200fd80595ed21c4da5a
title: Data Detect Legacy-Managed Package Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/einstein_data_detect_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98830a13af592f284753b6f97ed8616edd82f60698c7593ba9fb9291479a2d68
description: Familiarize yourself with common Data Detect terms.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data Detect Legacy-Managed Package Glossary

Familiarize yourself with common Data Detect terms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions.
            </p>
            <p style="margin-bottom:0;">Requires the Salesforce Shield add-on subscription or
              the Data Detect add-on license.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Data Detect legacy-managed package is unavailable for Summer '26. If you enabled Data Detect legacy-managed package before Summer '26, it remains available in your Salesforce org. We recommend that you use the new Salesforce Data Detect app instead. The new Data Detect app is now part of the Shield app. See [Data Detect End of Support](https://help.salesforce.com/s/articleView?id=005132108&type=1&language=en_US).

Scan

Data Detect’s search process.

Data Detect Policy

A set of criterion governing Data Detect scans. Your policy contains all of the data patterns that you want the app to search for on each object.

Pattern

The data format that a scan looks for. For example, the social security number pattern looks for 9-digit numbers divided by hyphens into sections of 3, 2, and 4 integers.

Match

Values detected across one or more fields that meet pattern criteria.