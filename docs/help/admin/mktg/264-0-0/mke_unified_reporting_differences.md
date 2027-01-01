---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79b8cd660b0a9de763a2da007745a950c982ca3141cf95946c3d6450cbbf7b7f
title: Differences Between Unified Reporting System Reports and Other Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_unified_reporting_differences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_differences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f81ce89e6723adf0dda4649fd8484ef462d9fa0b9916192ed147332f929ba8a
description: Get to know the differences between the unified reporting system and other Marketing Cloud Engagement reporting tools.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Differences Between Unified Reporting System Reports and Other Reports

Get to know the differences between the unified reporting system and other Marketing Cloud Engagement reporting tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

## Data Availability

Data availability and refresh policies in the unified reporting system differ from other reporting systems. This table compares data availability in the unified reporting system to Marketing Cloud Intelligence and data views.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e73">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e76">Unified Reporting System</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e79">MC Intelligence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e82">Data Views</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e73 "><strong>Channels supported</strong></td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e76 ">
              <ul>
                <li>Email</li>

                <li>SMS</li>

                <li>WhatsApp</li>

                <li>Push Notification</li>

                <li>Journey Events</li>

              </ul>
            </td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e79 ">
              <ul>
                <li>Email</li>

                <li>WhatsApp</li>

                <li>Push Notification</li>

                <li>In-App Message</li>

              </ul>
            </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e82 ">
              <ul>
                <li>Email</li>

                <li>SMS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e73 "><strong>Channel data set coverage</strong></td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e76 ">High </td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e79 ">Moderate </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e82 ">High </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e73 "><strong>Data update timing for send and engagement events</strong></td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e76 ">New sends appear within 24 hours. After that, the reporting system shows new data
              within 1 hour for email messages, or within 30 minutes for SMS, WhatsApp, and mobile app
              messages.</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e79 ">Within 24 hours</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e82 ">Near-real-time</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e73 "><strong>Data update timing for metadata updates</strong></td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e76 ">Within 24 hours</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e79 ">Never</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e82 ">Near-real-time</td>

          </tr>
        </tbody>
      </table>

## Data Granularity

With the unified reporting system, you can view some data that isn't available in other reports. This table compares the data granularity capabilities of the unified reporting system to Marketing Cloud Intelligence and Data Views in Marketing Cloud Engagement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e227">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e230">Unified Reporting System</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e233">MC Intelligence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e236">Data Views</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e227 "><strong>Aggregate Metrics</strong></td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e230 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e233 ">Yes</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e236 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e227 "><strong>Subscriber-Level Data</strong></td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e230 ">Yes</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e233 ">No</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e236 ">Yes</td>

          </tr>
        </tbody>
      </table>

## Functionality

This table compares the features and functionality found in the unified reporting system to the features of other reporting systems for marketing data.

   
| Category | Unified Reporting System | MC Intelligence | Data Views |
| --- | --- | --- | --- |
| **Required technical skills** | Can be used with or without writing code | No coding required | Coding required |
| **Integration with Salesforce Platform** | Shared toolset connected to other Salesforce products and datasets | No | No |
| **Custom dashboards** | Yes | No | No |
| **SendLog and custom data sets** | Yes | No | Yes |
| **Custom formulas and metrics** | Yes | No | Yes |

## Dimension and Metric Names

Some of the metric and dimension names used in reports are different between the unified reporting system and other systems that contain Marketing Cloud data. This table lists some of the most commonly used metric and dimension names.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e430">Channel</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e433">Unified Reporting System</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e436">MC Intelligence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e439">Reporting Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Channel" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d27552e430 ">WhatsApp</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e433 ">WhatsApp Reads</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e436 ">WhatsApp Opens</td>

            <td data-label="Reporting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e439 ">Metric</td>

          </tr>
          <tr class="">
            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e433 ">WhatsApp Read Rate</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e436 ">WhatsApp Open Rate</td>

            <td data-label="Reporting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e439 ">Metric</td>

          </tr>
          <tr class="">
            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e433 ">WhatsApp Sender Display Name</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e436 ">WhatsApp Channel Name</td>

            <td data-label="Reporting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e439 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e433 ">WhatsApp Failed Deliveries</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e436 ">WhatsApp Bounces - Failed and WhatsApp Bounces - Not Sent</td>

            <td data-label="Reporting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e439 ">Metric</td>

          </tr>
          <tr class="">
            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e433 ">WhatsApp Failure Rate</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e436 ">WhatsApp Bounces - Failed Rate and WhatsApp Bounces - Not Sent Rate</td>

            <td data-label="Reporting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e439 ">Metric</td>

          </tr>
          <tr class="">
            <td data-label="Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e430 ">Email</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e433 ">Email Message Purpose</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e436 ">Email Send Classification</td>

            <td data-label="Reporting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e439 ">Dimension</td>

          </tr>
        </tbody>
      </table>

In the unified reporting system, the WhatsApp Failed Deliveries metric is the sum of two Marketing Cloud Intelligence metrics: WhatsApp Bounces - Failed and WhatsApp Bounces - Not Sent. Similarly, WhatsApp Failure Rate combines the WhatsApp Bounces - Failed Rate and the WhatsApp Bounces - Not Sent Rate metrics.

## Other Differences

This table describes other minor differences that you might encounter when comparing reports created in the unified reporting system to reports you create elsewhere.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e558">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e561">Unified Reporting System</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e564">MC Intelligence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27552e567">Data Views</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e558 ">Date ranges</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e561 ">Date ranges are inclusive. For example, for the date range January 1–January 31,
              reports include data for January 31.</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e564 ">Date ranges are inclusive.</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e567 ">Date ranges can be inclusive or exclusive, depending on how you write queries.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e558 ">Filtering</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e561 ">
              <ul>
                <li>Dashboards don’t include email test sends.</li>

                <li>All dashboards filter email sends marked as “Suppress from Reports” or with
                  <code>isFalseBounce</code>. However, this data is available through custom pivot
                  tables and reports.
                </li>

                <li>Dashboards and reports filter engagement metrics from deleted contacts, journeys, and
                  sends.</li>

                <li>SMS data and metrics include only terminal events. Intermediary Delivery Receipt states
                  aren’t available.</li>

              </ul>
            </td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e564 ">
              <ul>
                <li>Included dashboards filter test sends.</li>

                <li>All dashboards, pivot tables, and reports filter sends marked as “Suppress from
                  Reports.”</li>

                <li>Reporting data retains aggregated engagement metrics from deleted contacts, journeys,
                  and sends.</li>

              </ul>
            </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e567 ">Data views filter deleted contacts.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e558 ">SMS event categorization</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e561 ">
              <ul>
                <li>Provides explicit DELIVERED and UNDELIVERED events.</li>

                <li>Provides explicit SUBSCRIBE, UNSUBSCRIBE, and UNKNOWN_KEYWORD events.</li>

              </ul>
            </td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e564 ">
              <ul>
                <li>Provides generic delivery events.</li>

                <li>Provides generic MobileOriginated events for opt-in, opt-out, and unknown keyword
                  events.</li>

              </ul>
            </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e567 ">
              <ul>
                <li>Provides generic delivery events.</li>

                <li>Provides generic MobileOriginated events for opt-in, opt-out, and unknown keyword
                  events</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e558 ">Time zone</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e561 ">Data is stored in UTC, but reports use the time zone set in <span>Marketing Cloud Next</span>.</td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e564 ">Based on the parent business unit’s time zone.</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e567 ">Based on Central Standard Time.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e558 ">Historical data</td>

            <td data-label="Unified Reporting System" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e561 ">From the first time you connect <span>Marketing Cloud Engagement</span>, up to 90 days of
              historical data is available. Data collected after that is kept indefinitely. </td>

            <td data-label="MC Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e564 ">From the first time you load, up to 90 days of historical data is available. Data
              collected after that is kept up to 2 years</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d27552e567 ">Data views retain only the past 6 months of data.</td>

          </tr>
        </tbody>
      </table>