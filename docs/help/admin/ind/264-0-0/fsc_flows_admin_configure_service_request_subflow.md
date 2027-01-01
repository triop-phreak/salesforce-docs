---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e240c3752d5a0066584962d703c6c0e1fd754c53281c0c01d3bcd4fc34a04bd6
title: Customize the Create Service Request Subflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_configure_service_request_subflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_configure_service_request_subflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 667baace60aeede8e75c4d83432ef26c1231b66023b29bbdfa37a0f63d7d24b8
description: The Create Service Request subflow is installed as a standard flow template. Clone the template and link it to your case record type.
products:
  - Financial Services
release: "264"
---
# Customize the Create Service Request Subflow

The Create Service Request subflow is installed as a standard flow template. Clone the template and link it to your case record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list of flows, next to Subflow: Create Service Request, click **Open**.
3. Click **Save As**, and select **A New Flow**.
4. Enter a label for the flow, and click **Save**.
5. In the left pane, click the **Manager** tab.
6. Under Variables, click **CaseRecordTypeId**.
7. In the Edit Variable window’s Default Value field, paste the case record type ID that you copied from the browser.
8. Click **Done**.