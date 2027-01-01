---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86eb3d5ed6edcbd0c95bd78b8c70f87e836491b93561a9e8d818a1e6404f74d9
title: Create the Intraday Omni Supervisor Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_the_intraday_omni_supervisor_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_the_intraday_omni_supervisor_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a216a018b274f5aa32b8852921784ba14071a2a19a6a62bcc1d5145e7bf2f722
description: Build the custom Lightning Web Component (LWC) page required to embed Intraday Management inside Omni Supervisor.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create the Intraday Omni Supervisor Page

Build the custom Lightning Web Component (LWC) page required to embed Intraday Management inside Omni Supervisor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122734e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122734e69 ">To create or customize Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122734e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter and select **Lightning App Builder** in the Quick Find box.
2. Click **New**.
3. Select **Omni Supervisor Page** and click **Next**.
4. Enter a label in the Label field (e.g., Intraday or UWM) and click **Next**.
5. Select the **One Region** layout and click **Done**.
6. In the left components panel, locate the **Intraday Data** component.
7. Drag and drop the component onto the canvas region.
8. Click **Save**.