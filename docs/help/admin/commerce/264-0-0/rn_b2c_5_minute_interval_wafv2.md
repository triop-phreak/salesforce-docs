---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8c0a7d9dee0d25eef387885277a8e056a923966323b8f05b807199c5ef50ee
title: Five Minute Minimum Period Enforced for WAF Log Retrieval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_5_minute_interval_wafv2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_5_minute_interval_wafv2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f353d9a6ca37b867913c5c03011361e43175dfb39f5eb7641ffebc3fff790bf
description: A minimum period of five minutes is now enforced for retrieving WAF logs. This enhancement prevents setting the end time for log requests within five minutes of the current time.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Five Minute Minimum Period Enforced for WAF Log Retrieval

A minimum period of five minutes is now enforced for retrieving WAF logs. This enhancement prevents setting the end time for log requests within five minutes of the current time.

**How:** Log entries are made for 60-minute increments of traffic requests to your storefront. For example, The current time is 2 pm. To retrieve a 60-minute increment log file, set the start time at 12:55 pm and the end time at 1:55 pm. The setting is for a 60-minute increment and the end time isn’t within five minutes of the current time (2 pm).

This change ensures improved accuracy and reliability in log retrieval and gives you more flexibility and control when querying WAF logs. Adherence to specified time frames is now guaranteed, enhancing the overall querying experience and making it easier for you to access information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24728e42">OCAPI Call Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="OCAPI Call Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d24728e42 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>POST https//&lt;yourvanityhostname&gt;/s/-/dw/data/v18_8/log_requests/ecdn
                                
                                HEADER
                                Authorization: Bearer aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa
                                
                                REQUEST BODY
                                {zone_name: "redcliff.de", start_time: "2024-04-04T12:55:00.000Z", end_time: "2024-04-04T01:55:00.000Z"}
                            </code></pre>
          </td>

        </tr>
      </tbody>
    </table>