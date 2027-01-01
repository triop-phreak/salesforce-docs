---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa4a81b9826d2843057a7359a1affe11673d18c4222ae0b862426a53aff3e35f
title: Check Device Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_check_device_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_check_device_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d33ec0b7431e02d904e0a09632a26eb2d8b553647c0a049409e6525fd42cb80
description: To view specific device logs, select filters.
products:
  - Consumer Goods
release: "264"
---
# Check Device Log

To view specific device logs, select filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4808e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4808e68 ">To check device logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4808e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click **Device Events Logs**.
3. Select the appropriate filter.
    
    Event Logs appear based on the selected filters.
4. To export the list of logs, click **Export as CSV**.
5. To generate the URL for sharing the event logs, click **Share**.
6. To view the details of a log event, from the Link column, click **Details**.
    
    The Client Device Events Detail page appears with detailed information about the error. For sync-related errors, the page shows the cause of the error followed by additional details, such as affected records and device information.