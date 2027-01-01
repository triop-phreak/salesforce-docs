---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 954cb74a8b2f55c1b5967dd2f7c3cb9dfac3818fd41a34852dd813820ee18b70
title: Set Up and Configure Household Snapshot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_household_snapshot_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_household_snapshot_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72884e87520883f37c040d4648947e21e48584760c95e310f3df3f65776690a
description: Configure Household Snapshot to give advisors a view of primary member details and account details directly on the household record page, without navigating across multiple records during client interactions.
products:
  - Financial Services
release: "264"
---
# Set Up and Configure Household Snapshot

Configure Household Snapshot to give advisors a view of primary member details and account details directly on the household record page, without navigating across multiple records during client interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d322411e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322411e66 ">To edit Lightning components in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322411e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Household Snapshot shows key client and household details at the top of the household account record page. It gives advisors a view of the most relevant information without going to a contact record or another system.

A configuration sets the fields that Household Snapshot shows. Create and activate a configuration, and then select the configuration on the record page.

Before you create a configuration, see [Household Snapshot Default Fields Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_household_snapshot_fields.htm&release=264.0.0&type=5 "Before customizing Household Snapshot, review the fields that appear by default in each section for your org's data model.").

1. From Setup, in the Quick Find box, enter Household Snapshot Settings, and then select **Household Snapshot Settings**.
2. On the Household Snapshot Settings Setup page, click **New Configuration**.
3. In the New Configuration modal, click **Create from Scratch**, or select a prebuilt template.
4. On the Define step, enter a label, API name, and description for the configuration, and then click **Next**.
5. On the Configure step, in the Primary Member Fields section, select the fields to show in the Primary Member Details section of the component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Primary Member Details section relies on account-contact relationships. If a household record doesn't have a primary member, the component doesn't show any primary member data.
6. In the Account Fields section, select the account fields to show in the Account Details section of the component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can add fields to both the Primary Member Details and Account Details sections. Additional fields from the Account object show different values depending on your Salesforce preference for data model, because the data structure differs between the standard objects data model and the Financial Services Cloud Managed Package data model.
7. Click **Next**.
8. On the Activate step, turn on the **Activate this configuration** toggle, and then click **Save Configuration**.
    
    Turn on the toggle to make the configuration available for selection in Lightning App Builder. Otherwise, the configuration stays inactive.
9. From Setup, in the Quick Find box, enter Agentic Advisor, and then select **Agentic Advisor**.
10. Go to the Client Detail section.
11. If your Salesforce preference is set to the standard objects data model, then next to the Household Record Page, click **Go to Lightning App Builder**. If your Salesforce preference is set to the Financial Services Cloud Managed Package data model, then next to the Household Record Page (Managed Package), click **Go to Lightning App Builder**.
12. Click the Household Snapshot component on the record page to open its properties.
13. In the properties, select the configuration.
14. Save and activate the page.
    
    Activate each record page in Lightning App Builder after configuration. Advisors don't see the configured components until the page is activated.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you're activating a household record page, then make sure that you assign the page to the same record type that you used when you configured household accounts. Assigning the page to a different record type can cause the Household Snapshot component to show incorrect data or no data.
15. To change a configuration later, on the Household Snapshot Setup page, find the configuration in the list, and select **Edit**, **Clone**, or **Delete** from its row actions.
    
    Updates to an active configuration apply automatically wherever the configuration is selected, including external surfaces such as Microsoft Teams. You don't need to select or save the configuration again.