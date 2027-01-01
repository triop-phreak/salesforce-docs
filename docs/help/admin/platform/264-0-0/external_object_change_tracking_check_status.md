---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4caa2cecdcdf56c312f01641a289a4fe3667dc1872a561c7bbaf09afda6b3fc1
title: Check the External Change Data Capture Status for an External Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_object_change_tracking_check_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_check_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6010258e7158d26b818ce892f3544bc0910ceffb2e6bfcd4bef9eab8c332f103
description: You can quickly check the change-tracking status from an external object’s detail page. More detailed monitoring is also available.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Check the External Change Data Capture Status for an External Object

You can quickly check the change-tracking status from an external object’s detail page. More detailed monitoring is also available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194955e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194955e38 ">To create or edit external objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194955e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter External Objects, and then select **External Objects**.
2. Click the label of the external object.
    
    The External Change Data Capture Status field shows one of the following statuses.
    
    - Disabled—Either the data source or the external object doesn’t have external change data capture enabled.
    - Error—External change data capture encountered an error in the last poll for changes and stopped. After resolving the error, restart external change data capture.
    - Running—External change data capture is running and polls the external system in the configured time interval for changes.
    - Stopped—External change data capture isn’t scheduled to poll for changes.