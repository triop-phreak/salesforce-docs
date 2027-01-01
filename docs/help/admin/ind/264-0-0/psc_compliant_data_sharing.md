---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13dba32b3f851bbc10143ef20ba82b527b935b2bff2016757ab66fd2df6e192a
title: Compliant Data Sharing in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_compliant_data_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_compliant_data_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 054794cf6611969aab0b28f3b35f3c01f252086aeeab7ab51fcfcb391570e2a1
description: Increase collaboration between internal and external users and maintain compliance with regulations and policies associated with the handling of confidential or sensitive information.
products:
  - Public Sector
release: "264"
---
# Compliant Data Sharing in Public Sector

Increase collaboration between internal and external users and maintain compliance with regulations and policies associated with the handling of confidential or sensitive information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121647e61">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121647e61 ">To grant compliant data sharing access to internal users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121647e61 ">Configure Compliant Data Sharing</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121647e61 ">To add or update participants, assign participant roles, and manage participant
            status:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121647e61 ">Use Compliant Data Sharing</td>

        </tr>
      </tbody>
    </table>

Use compliant data sharing to extend access to specific records that would otherwise be private, without the need for complex code. For internal users, define participant roles for each parent entity, and configure the level of default access that each participant should have. Provide Experience Cloud users with the ability to collaborate on certain records. Assign or remove access for specific participant groups and roles as needed, and track participant access for compliance.

For example, in Grantmaking, give grantmakers access to manage budget, funding award, and individual application records, and share these records with other internal participants based on their role. To streamline application completion, give grantseekers the ability to add participants to a grant application so they can update application details, such as the requested amount.

You can use compliant data sharing to manage access to records of these objects in Public Sector:

- Account
- Application Form
- Application Form Evaluation
- Budget
- Case Proceeding
- Custom object
- Funding Award
- Funding Opportunity
- Individual Application
- Interaction
- Interaction Summary
- Opportunity
- Public Complaint
- Recruitment Requisition

When you enable Compliant Data Sharing for the Case Proceeding and Public Complaint objects, the Case Proceeding Participant and Complaint Participant objects store two types of records.

- Records that reference an account or contact to associate a party with a case proceeding or public complaint.
- Records that reference a user or group to share a case proceeding or public complaint with them in a compliant manner.

For the Case Proceeding Participant and Complaint Participant objects, create record types and page layouts that include **Participant Role** and **Active** fields for the party-association and data-sharing scenarios. Then, give users access to the record types and page layouts that they need for their workflows.

#### See Also

- [Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&type=5&language=en_US)
- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)
- [Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&type=5&language=en_US)