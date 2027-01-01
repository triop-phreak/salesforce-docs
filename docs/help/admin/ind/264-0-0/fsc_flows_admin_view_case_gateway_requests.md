---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ef392b9ce0773280af66e0a4ad05f21016cac7f4c21688188d548e03d1bfb38
title: View a Flow’s Output
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_view_case_gateway_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_view_case_gateway_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87f2f707acc067de809d50eeef8f613eb3a7ac14de5aecf5244104bea8604c90
description: A flow’s output is a case record and a JSON string. The JSON string contains the key pieces of information that are provided during the execution of the flow. If you have an integrated back-end system, you can use the JSON string to record the collected information into your back-end system. To view a flow’s JSON output in Lightning Experience, create a report.
products:
  - Financial Services
release: "264"
---
# View a Flow’s Output

A flow’s output is a case record and a JSON string. The JSON string contains the key pieces of information that are provided during the execution of the flow. If you have an integrated back-end system, you can use the JSON string to record the collected information into your back-end system. To view a flow’s JSON output in Lightning Experience, create a report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Create a custom report type.
    1. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
    2. Click **New Custom Report Type**.
    3. In the Primary Object list, select **Case Gateway Requests**.
    4. Enter a label for the report type. The label can be up to 50 characters long.
    5. Enter a description for the report type. The description can be up to 255 characters long.
    6. Select the category in which you want to store the custom report type.
    7. Click **Next**, and then click **Save**.
2. Create a report.
    1. In your org, on the Reports tab, click **New Report**.
    2. In the list of report types, select your report type, and then click **Next**.
    3. Add the Integration Payload field to the report.
    4. Click **Save & Run**.