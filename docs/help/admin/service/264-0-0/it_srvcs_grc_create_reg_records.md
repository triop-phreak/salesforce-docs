---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07d690738124092b33642f336dec768c4037f6b22e87fe73a4d9de4435b7cce4
title: Create and Manage Regulatory Records for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_grc_create_reg_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_grc_create_reg_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b669071ab80525e37afaac20fb1f2c8844ac22ced935578def5d1b2dec327849
description: Add a regulatory authority, the regulations it issues, and the clauses within each regulation to capture external requirements as structured records you can map to internal policies and controls.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create and Manage Regulatory Records for IT Compliance

Add a regulatory authority, the regulations it issues, and the clauses within each regulation to capture external requirements as structured records you can map to internal policies and controls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18580e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18580e74 ">To create and manage regulatory records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18580e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

IT Compliance uses a versioned record system to keep an audit trail of regulatory content. When you create a regulation or a regulation clause, a version record is automatically created in Draft status. Always create a new version when a regulatory authority publishes a meaningful update, so you retain the history of what was in effect at any point in time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Though the existing documentation talks about Regulatory records for Process Compliance Navigator, the same concepts apply for these records for IT Compliance in IT Service.

1. From the App Launcher, find and select **IT Compliance**.
2. To capture the body that issues regulations, such as a government agency or industry standards organization, open **Regulatory Authorities** from the navigation menu, click **New**, and enter the authority details.
    
    For more details about creating a regulatory authority, see [Create a Regulatory Authority Record](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_regulatory_authority.htm&type=5&language=en_US).
3. To capture a specific regulation issued by an authority, such as SOC 2 or NIST CSF, open **Regulations** from the navigation menu, click **New**, and enter the regulation details.
    
    For more details about creating a regulation and a regulation version, see [Create a Regulation and a Regulation Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_regulation_version.htm&type=5&language=en_US).
4. To define a specific provision within a regulation, click **Related** on the regulation record.
5. Click **New** on Regulation Clauses and enter the clause details.
    
    For more details about creating a regulation clause and a regulation clause version, see [Create a Regulation Clause and a Regulation Clause Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_regulation_clause_version.htm&type=5&language=en_US).
6. Save your changes.

Map each regulation clause version to the internal policy clauses and compliance controls that enforce it. See [Manage Regulation Clauses and Regulation Clause Versions for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_grc_manage_reg_clauses.htm&release=264.0.0&type=5 "Map regulation clauses to internal policies and controls, publish and activate clause versions, and manage amendments as regulatory authorities update their requirements.").