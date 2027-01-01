---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a529e984125145b45d11fc2895e575e265aecb8bc126d504332b9f05836cbae6
title: Create and Share the License, Permit, and Inspections Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_lpi_analytics_create_share_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_lpi_analytics_create_share_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8739f3c6bebf886e8d8bda13cc7b2ee0bca3f9861dabbebd2872c1342281bf22
description: Create an app from the Analytics for Licenses, Permits, and Inspections template, and share the app with your Public Sector users.
products:
  - Public Sector
release: "264"
---
# Create and Share the License, Permit, and Inspections Analytics App

Create an app from the Analytics for Licenses, Permits, and Inspections template, and share the app with your Public Sector users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89207e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89207e63 ">To create, share, and view the Analytics for Licenses, Permits, and Inspections
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89207e63 ">CRM Analytics Plus Admin AND TCRM for Public Sector Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89207e63 ">To view the Analytics for Licenses, Permits, and Inspections app: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89207e63 ">CRM Analytics Plus User AND TCRM for Public Sector User</td>

          </tr>
        </tbody>
      </table>

1. In Analytics Studio, click **Create** and then select **App**.
2. Select the **Analytics for Licenses, Permits, and Inspections** template, then click **Continue**.
3. Review the preview page, then click **Continue**.
4. To create an app or use settings from an existing app, make a selection and then click **Continue**.
    
    Analytics Studio runs a compatibility check of the data in your Salesforce org.
5. If the compatibility check uncovers any issues, follow the instructions in the error message to resolve them. Then, try to create the app again. When the compatibility check completes successfully, click **Looks good, next**.
6. Name your app, then click **Create**.
    
    The process takes a few minutes. When it completes, refresh the page. If you receive an error saying the Analytics Integration User doesn’t have access to selected fields, then update the field-level security for the app.
    
    When Analytics Studio finishes creating the app, share it with your users. You can share it only with users who are assigned the admin or user permission sets for Analytics for Licenses, Permits, and Inspections.
7. In your app in Analytics Studio, click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/analytics_dropdown_icon.png).
8. On the Give Access tab of the share window, under Invite others, add the names of users in your org.
9. For every user, select their level of access: Viewer, Editor, or Manager.
10. Save your changes.