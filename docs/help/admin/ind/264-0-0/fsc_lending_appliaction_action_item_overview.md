---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00b79c03e47d6fe585a291adba019adebb6658734c808fc8533d7a6eddd930b1
title: Application Action Items for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_appliaction_action_item_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a15513aa606b9d6571af1e2498c02ee8041dde93734660aabd44f88cf88d83e
description: "Bankers can create an Application Action Item on the Application Form Product record page. The creation of an application action item triggers the Digital Lending: Assign Application Action Item flow that automatically assigns an application action item to another user on the flow orchestration work guide component. The assigned user can be a banker, underwriter, or loan applicant."
products:
  - Financial Services
release: "264"
---
# Application Action Items for Digital Origination for Lending

Bankers can create an Application Action Item on the Application Form Product record page. The creation of an application action item triggers the Digital Lending: Assign Application Action Item flow that automatically assigns an application action item to another user on the flow orchestration work guide component. The assigned user can be a banker, underwriter, or loan applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Preconfigured Salesforce Flows provide a declarative process automation for your users with point-and-click automation. When the creation of an application action item triggers the flow, the assigned user receives an email notification. The user reviews the action item on the Application Form Product record page work guide component.

The application action item process contains these flows:

- Digital Lending: Assign Application Action Item - Allows a flow user to create and assign an application action item.
- Digital Lending: Evaluate Review Offer Action Item - Allows the user assigned to a new review offer to review the associated application form product proposal record details and approve or reject the offer.
- Digital Lending: Get Username - Gets the username of an applicant that’s used to assign actions to them.
- Digital Lending: Review Offer - Get the application form product proposal record details. The user selects to approve or reject the offer.

- **[Assign Permissions for Application Action Items](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_permissions.htm&release=264.0.0&type=5)**  
    Assign the Digital Lending, Compliant Data Sharing, and Run Flows permissions.
- **[Update Object Permissions for Application Action Items](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_permissions_objects.htm&release=264.0.0&type=5)**  
    Enable object permissions. For each object, update the field access to suit your use case.
- **[Enable Compliant Data Sharing Object Settings for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_application_action_item_cds_object_settings.htm&release=264.0.0&type=5)**  
    Users can add, remove, and edit participants for CRM and Experience Cloud users for Application Forms.
- **[Set Up the Salesforce Flows for Application Action Item](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_flows.htm&release=264.0.0&type=5)**  
    The Assign Application Action Item, Get Username, and Review Offer flows are active by default. Clone and activate the Evaluate Review Offer Action Item flow.

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Flow Orchestration Work Guide](https://help.salesforce.com/s/articleView?id=experience.rss_flow_orchestration_work_guide_component.htm&type=5&language=en_US)