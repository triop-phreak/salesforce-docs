---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 668306b200cc1dc754f37489e676f2e24186f6a4b2f4fa638704ca6dc5d6cc7a
title: Configure Compliance Statements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_compliance_statements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_compliance_statements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63b6f63fda0ccc690f5fb2560c053b5fc060cc034bae1e8f8a8661a720a76ac1
description: Create compliance statements and agreements to make sure that field reps follow regulatory standards and company policies during healthcare professional interactions.
products:
  - Life Sciences
release: "264"
---
# Configure Compliance Statements

Create compliance statements and agreements to make sure that field reps follow regulatory standards and company policies during healthcare professional interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d251968e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251968e69 ">Create and manage compliance statement definitions and configure sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251968e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251968e69 ">Create and Edit access for Salesforce admins to the ComplianceStatementDefinition
              object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251968e69 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251968e69 ">Read access to the ComplianceStatementDefinition object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251968e69 ">Life Sciences Commercial User</td>

          </tr>
        </tbody>
      </table>

Compliance statements can be informational notes or mandatory agreements that require a checkbox for acknowledgment. Salesforce captures a digital snapshot of these statements and their acknowledgment status upon visit submission for audit purposes.

1. From the App Launcher, find and select **Compliance Statement Definitions**.
2. Click **New** and configure the statement fields.
    
    - **Statement Text**: The full text of the policy or certification.
    - **Module Type**: Visit.
    - **Statement Type**: **Compliance Note** for informational text or **Compliance Agreement** for a checkbox.
    - **Statement Requirement Level**: **Required** to block visit submission until acknowledged, **Optional**, or **None**.
    - **Display Order**: A number to sequence multiple statements.
    - **Active**: Selected.
3. Save your changes.
4. Use sharing rules or manual sharing to grant **Read** access to the relevant field users or territories.
    
    Users only see the statements shared with them, allowing you to target specific teams with different compliance requirements.