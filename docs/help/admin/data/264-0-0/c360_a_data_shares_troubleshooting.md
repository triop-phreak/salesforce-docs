---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fb947cb7d7e4e29e1bd7f385fa572644a991d083656368c0249c41d1b40178d
title: Troubleshoot Data Share Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_shares_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6cdc6f243d08730b4d2b952077f123bf5d45ca7346ca0a63b6a6c3eca70a7fd
description: Get tips for solving the most common data share and data share target errors.
products:
  - Data 360
release: "264"
---
# Troubleshoot Data Share Errors

Get tips for solving the most common data share and data share target errors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161324e36">Error</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161324e39">Troubleshooting Suggestions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d161324e36 ">Authentication error when setting up a Snowflake data share target.</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d161324e39 ">
            <ul>
              <li>Confirm that Data Cloud IP addresses are included in the Snowflake list of allowed IP
                addresses. Learn how to <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_add_ip_networking_policy.htm&amp;release=264.0.0&amp;type=5" title="If you encounter an authentication error when setting up a Snowflake data share target, make sure to include Data Cloud IP addresses in Snowflake. Create an IP networking policy in Snowflake that lists the allowed Data Cloud IP addresses.">add an IP
                  networking policy to Snowflake</a>.</li>

              <li>Confirm that your local machine’s IP address is added to the Snowflake list of allowed
                IP addresses. To add your IP address to this list, contact your Snowflake account
                admin.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d161324e36 ">Internal server error while data sharing. The Salesforce support team is notified of
            the problem. Contact Salesforce Support, and provide contextual information, such as the URL
            of the page requested and the error ID shown on the page.</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d161324e39 ">In your browser, switch to Incognito mode and try again.</td>

        </tr>
      </tbody>
    </table>

- **[Add an IP Networking Policy](https://help.salesforce.com/s/articleView?id=data.c360_a_add_ip_networking_policy.htm&release=264.0.0&type=5)**  
    If you encounter an authentication error when setting up a Snowflake data share target, make sure to include Data Cloud IP addresses in Snowflake. Create an IP networking policy in Snowflake that lists the allowed Data Cloud IP addresses.