---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3328ba60a1e4e4f1b4aac1136c234b68ed504150078adcb9efc4b888f56555ba
title: Add Data Cloud Salesforce Connector Permissions for Invoice Risk Scoring (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_connector_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_connector_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d2a123fcbafe3358bbe1960334b83bcac90f67fc43ef5d3b4d17c897a42a797
description: To ingest invoice objects and fields into Data 360, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.
products:
  - Revenue Cloud
release: "264"
---
# Add Data Cloud Salesforce Connector Permissions for Invoice Risk Scoring (Pilot)

To ingest invoice objects and fields into Data 360, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112590e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112590e72 ">To configure Data Cloud Salesforce Connector permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112590e72 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From Setup, use the Quick Find box to find and select **Permission Sets**.
2. Click the required permission set to edit it, then open System Permissions under the App section.
3. Add the Manage Billing, Manage Billing Access, View All Data, and View All Fields (Global) system permissions for the Data Cloud Salesforce Connector permission set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Data Cloud Salesforce Connector permission set is available only after you connect your Salesforce org to Data Cloud. For deployed orgs that haven't been updated recently, the permission set is listed as Salesforce CDP Salesforce Connector Integration, Customer Data Platform Salesforce Connector Integration, or Customer 360 Audiences Salesforce Connector Integration.
4. Add the Manage Billing Access system permission to the Customer 360 Data Platform Integration permission set.
5. Edit the Data Cloud Data Space Management app permission for the Data Cloud Architect permission set to include the required data space.