---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a35312fa7d7e9e9bbc4eb69b7c484cad120fbea3da29f0871ed7be6f59bd5622
title: Set Up the CRM Analytics Live App in a VPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_vpc_ea_live_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_vpc_ea_live_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f69a6c89f34bbe15610d06b90a1e64f17ce42a5f4d4845c43db19abfc1cecc81
description: Set up your organization to use CRM Analytics dashboards in Quip VPC. After you set it up, users can see and update filters directly in their documents.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Set Up the CRM Analytics Live App in a VPC

Set up your organization to use CRM Analytics dashboards in Quip VPC. After you set it up, users can see and update filters directly in their documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20466e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20466e52 ">To configure the CRM Analytics live app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20466e52 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To access the CRM Analytics live app in Quip, users need a CRM Analytics Growth or CRM Analytics Plus license.

1. In Salesforce, go to the Setup page.
2. In the Quick Find box, enter CORS and click **New**.
3. For the Origin URL Pattern, enter https://\*YOURCOMPANY.qvpc-apps.com.
    
    ![New CORS with URL entered](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_vpc_new_cors.png)
4. In the Quick Find box, enter Analytics.
5. Under Analytics, click **Allowlist**, and then **New**.
    
    ![New allowlist URL for Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_analytics_whitelist.png)
6. Enter a site name. To make it easier to identify later, we recommend naming it TableauCRMQuip.
7. For the site URL, enter https://element-e-w-j9j-a-hh-o-xa.YOURCOMPANY.qvpc-apps.com.
8. Click **Save and New**.
9. Use the CRM Analytics live app in a sandbox org.
    1. Enter a site name.
    2. Enter your Quip site URL using the format https://YOURCOMPANY-sbx.YOURCOMPANY.onquip.com. Save the action.
10. Use the Einstein Anlytics live app in production.
    1. Enter a site name.
    2. Enter your Quip site URL using the format https://YOURCOMPANY.onquip.com. Save the action.
11. In Setup, add these URLs as Trusted URLs with all Content Security Policy (CSP) directives selected.
    - https://\*.salesforce-experience.com
    - Sandbox: https://YOURCOMPANY-sbx.YOURCOMPANY.onquip.com
    - Production: https://YOURCOMPANY.onquip.com
    - https://\*.salesforce.com
    - https://\*.force.com
        
        If https://\*force.com is already a CSP trusted site, don’t readd it.
    - https://\*.site.com
    - https://\*.salesforce-sites.com

To let your VPC users add CRM Analytics dashboards in Quip, [enable the CRM Analytics live app.](https://help.salesforce.com/s/articleView?id=xcloud.quip_vpc_live_app.htm&release=264.0.0&type=5 "Give your new VPC users access to first-party live apps in a document, like the Salesforce List, Salesforce Record, or CRM Analytics live app.")