---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 109705af2a658c33c95770b9ace3f3faaf18fa79c9e13610bc2849bb06d9cc74
title: Clone and Activate Book Service Appointment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_bookservice_clone_and_activate_book_service_appointment_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_clone_and_activate_book_service_appointment_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8d15369837d27240da904df684ca413889484746cc66dd93d6fd28f4d9620ed
description: Clone a screen flow to book service appointments. This procedure guides you through setting up a new flow, adding the necessary components, and configuring the flow to book service appointments efficiently.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Clone and Activate Book Service Appointment Flow

Clone a screen flow to book service appointments. This procedure guides you through setting up a new flow, adding the necessary components, and configuring the flow to book service appointments efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, then click **Next**.
4. Select **Screen Flow**, and then click **Create**.
5. Add the Screen element to the canvas.
6. For Label, enter Book Service Appointment.
    
    The API Name is automatically set to Book\_Service\_Appointment.
7. From the Components list, drag the **Book Service Appointments** component to the canvas.
8. For API Name, enter a name.
    
    For example, Book Service Appointment.
9. In the Work Order ID picklist, select **New Resource**.
10. In the Resource Type picklist, select **Variable**.
11. For API Name, enter a name.
12. In the Data Type picklist, select **Text**.
13. Click **Done**.
14. Save the configuration.
15. Click **Save**.
16. Enter a label and API name for the flow, and then click **Save**.
17. Activate the flow.