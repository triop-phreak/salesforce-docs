---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f514faa8db48f3538f05e81fdb52461c366f9b3b57550a16a86a14d2bb52a589
title: B2C Commerce 2026 Deployment Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_deploy_schedule_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_deploy_schedule_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60238617189f4cddad8f7acaeaad190fb23aba645671f0976c4b618594f22e2a
description: To uphold our commitment to customer trust and to make sure that our B2C Commerce releases meet our rigorous standards, we deploy the B2C Commerce major releases to customers in four phases. See the Deployment table for information about which instances are included in each major release phase.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce 2026 Deployment Schedule

To uphold our commitment to customer trust and to make sure that our B2C Commerce releases meet our rigorous standards, we deploy the B2C Commerce major releases to customers in four phases. See the Deployment table for information about which instances are included in each major release phase.

B2C Commerce deployment dates are subject to change, but deployment typically happens within 1-2 weeks of the published date. We update these dates as soon as we’re aware of changes.

Production releases occur between 2:00 AM - 7:00 AM local Point of Delivery (POD) time.

On-Demand Sandbox releases occur in 2:00 AM - 7:00 AM windows:

- ODS-US - EST
- ODS-AP - JST
- ODS-EU - BST

B2C Commerce 2026 Deployment Schedule–Releases 26.1 - 26.10           
| Deployment | 26.1 | 26.2 | 26.3 | 26.4 | 26.5 | 26.6 | 26.7 | 26.8 | 26.9 | 26.10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Included in Salesforce Release Notes | Spring ’26 | Spring ’26 | Spring ’26 | Spring ’26 | Spring ’26 | Summer ’26 | Summer ’26 | Summer ’26 | Summer ’26 | Winter ’27 |
| Preview | Dec-04 (Thu) | Jan-27 (Tue) | Feb-24 (Tue) | Mar-24 (Tue) | Apr-21 (Tue) | May-19 (Tue) | Jun-23 (Tue) | Jul-21 (Tue) | Aug-18 (Tue) | Sep-29 (Tue) |
| Preview Update | Dec-18 (Thu) | Feb-03 (Tue) | Mar-03 (Tue) | Mar-31 (Tue) | Apr-28 (Tue) | May-28 (Thu) | Jun-30 (Tue) | Jul-28 (Tue) | Aug-25 (Tue) | Oct-06 (Tue) |
| Major: AUS PODs | Jan-06 (Tue) | Feb-10 (Tue) | Mar-10 (Tue) | Apr-07 (Tue) | May-05 (Tue) | Jun-09 (Tue) | Jul-07 (Tue) | Aug-04 (Tue) | Sep-01 (Tue) | Oct-13 (Tue) |
| Major: JAPAN PODS & PODS 283/282, 290/291, 293/292, 295/294 | Jan-13 (Tue) | Feb-12 (Thu) | Mar-12 (Thu) | Apr-09 (Thu) | May-07 (Thu) | Jun-11 (Thu) | July-09 (Thu) | Aug-06 (Thu) | Sep-03 (Thu) | Oct-15 (Thu) |
| Major: EMEA PODs **Excluding** PODs 284/285, 270/271, 240/241, 330/331 | Jan-22 (Thu) | Feb-19 (Thu) | Mar-19 (Thu) | Apr-16 (Thu) | May-14 (Thu) | Jun-18 (Thu) | Jul-16 (Thu) | Aug-13 (Thu) | Sep-24 (Thu) | Oct-22 (Thu) |
| Major: **Remaining** AMER PODs & EMEA PODs 284/285, 270/271, 240/241, 330/331 | Jan-29 (Thu) | Feb-26 (Thu) | Mar-26 (Thu) | Apr-23 (Thu) | May-21 (Thu) | Jun-25 (Thu) | Jul-23 (Thu) | Aug-20 (Thu) | Oct-01 (Thu) | Oct-29 (Thu) |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Deployment Instances">
      <caption>Deployment Instances</caption>
      <colgroup>
        <col style="width:16.666666666666664%">
        <col style="width:50%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26818e405">Deployment</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26818e408">Instances</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26818e411">Impact</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Deployment" class="slds-cell-wrap" style="vertical-align:top;" headers="d26818e405 ">Preview; Preview Update</td>

          <td data-label="Instances" class="slds-cell-wrap" style="vertical-align:top;" headers="d26818e408 ">
            <p dir="ltr">All On-Demand Sandboxes </p>
            <p style="margin-bottom:0;" dir="ltr">Subscribe to your ODS Instance in Trust (for example: ODS-AP01, ODS,
              EU-01, ODS-US01, etc.)</p>
          </td>

          <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d26818e411 ">15 minutes of downtime for all sandboxes.</td>

        </tr>
        <tr class="">
          <td data-label="Deployment" class="slds-cell-wrap" style="vertical-align:top;" headers="d26818e405 ">Major Releases</td>

          <td data-label="Instances" class="slds-cell-wrap" style="vertical-align:top;" headers="d26818e408 ">New features and enhancements and defect fixes</td>

          <td data-label="Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d26818e411 ">
            <p dir="ltr">Typically doesn’t exceed 15 minutes of downtime for a storefront.</p>
            <p dir="ltr">Maintenance page is displayed.</p>
            <p style="margin-bottom:0;" dir="ltr">Jobs and replications are interrupted.</p>
          </td>

        </tr>
      </tbody>
    </table>