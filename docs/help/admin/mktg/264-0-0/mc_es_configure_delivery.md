---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a8c3504e59781da9578bdbdb038ca24af449845499f50ac8b711c34cc68bdac
title: Configure Delivery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_configure_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9eda6d8970f332c01adb4cc6e464a2f06dc1c19252fc4217614f25c2507a542
description: In Email Studio Send Flow, use Configure Delivery to set the timing of your sends and configure delivery options. In some accounts, some of these options aren’t enabled by default.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure Delivery

In Email Studio Send Flow, use Configure Delivery to set the timing of your sends and configure delivery options. In some accounts, some of these options aren’t enabled by default.

## Send Timing

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15921e41">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15921e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d15921e41 ">Send Immediately</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15921e44 ">Sends the email immediately after you review the email.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d15921e41 ">Schedule</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15921e44 ">
              <p>Send the email at the selected date and time. The system uses the time zone
                configured for the user scheduling the send. For example, if you schedule a send for
                7:30 AM and your time zone is Pacific Standard Time (PST), the send deploys at 7:30
                AM PST.</p>
              <p style="margin-bottom:0;">The send uses the records that are available at the time of the send, not
                when the email is scheduled. For accurate targeting, make sure that subscriber
                data is updated before the send.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Send Throttling

Use Send Throttling to set an hourly throttle limit without a window, a throttle window without an hourly limit, or an hourly limit with a time window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note When a send throttle window is configured before a daylight saving change, the throttle window can start or stop one hour later than intended.

 
| Option | Description |
| --- | --- |
| Delivery Window | Specify the start and end time for the send. |
| Hourly Threshold | Specify the maximum number of emails to send per hour. |

## Tracking

 
| Option | Description |
| --- | --- |
| Track Clicks | Wrap links in the send with a special URL that tracks clicks. |
| Suppress From Send Report | Suppress tracking data from reports and Email Studio Overview. Send results are sent to the Test Send Emails folder in Email Studio Tracking. |
| Tracking Destination Folder | Specify a destination for tracking data. The default value is the My Tracking folder. |
| Send Logging | Enable send logging for this send. |
| Send Tracking Results to Sales Cloud | Send the results of your email sends in Marketing Cloud Engagement to Sales Cloud. |
| Additional Info | Include email-level data for Web Analytics in the links of the email. |

## Advanced Options

 
| Option | Description |
| --- | --- |
| Multipart MIME | Send both HTML and text versions of the email. |

- **[Prebuild Burst Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_es_prebuild_burst_sending.htm&release=264.0.0&type=5)**  
    When enabled in your account, Prebuild Burst Sending allows you to send emails fast. The audience is locked down and the emails are built when the schedule send time is set. Use this feature for flash sales or emergency messaging.