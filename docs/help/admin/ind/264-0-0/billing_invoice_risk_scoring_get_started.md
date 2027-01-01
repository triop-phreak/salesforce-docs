---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bbaf2985d0a77c12b493d00085df34af6f70a0aa098e80cc0175a6a9bf6bb71
title: Get Started with Data 360 for Invoice Risk Score Predictions (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eee3fe7fffad856b917cbec1b8669e97699766988466dd512307ae6471037b33
description: Before you install and configure Invoice Risk Scoring, complete the prerequisites.
products:
  - Revenue Cloud
release: "264"
---
# Get Started with Data 360 for Invoice Risk Score Predictions (Pilot)

Before you install and configure Invoice Risk Scoring, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182546e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182546e72 ">To access Data 360 setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182546e72 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182546e72 ">To create a custom data space:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182546e72 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5).
    
    Data 360 is automatically provisioned when a Data 360 license is added to your Salesforce org. However, if auto provisioning isn't available or if you're working in a Developer Edition or sandbox org, you manually enable it. Data 360 can be enabled on a new or an existing Salesforce org.
2. [Create a custom data space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&language=en_US&type=5) so that all the relevant Data 360 objects related to risk score data can be mapped to it.
    
    Creating a custom data space is optional. To segregate your brand, region, or department data and services, create a custom data space. If you don't create a custom data space, all Data 360 objects are mapped to the default data space.
3. Deploy the Advanced Billing Bundle Data Kit and Common Billing Bundle Data Kit to Data 360 before configuring Invoice Risk Scoring.
    
    1. From the App Launcher, find and select **Data 360**.
    2. On the Data Streams tab, click **New**.
    3. Select **Salesforce CRM** as the connected source, and then click **Next**.
    4. In the Standard Data Bundles section, select **Advanced Billing Bundle Data Kit** and deploy it. Then select and deploy **Common Billing Bundle Data Kit**
    5. Review the data fields and click **Next**.
    6. Click **Deploy**.
    
    If you have data in Data 360 in other orgs, you can import that data by setting up a CRM Salesforce Org connection.