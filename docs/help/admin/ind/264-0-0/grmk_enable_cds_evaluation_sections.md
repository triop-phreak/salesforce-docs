---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd5aca0c4212f498f0e20291f2602fbdf1ad9ab89a02653429cba6e5a3fb6323
title: Control Reviewer Access to Evaluation Sections with Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_enable_cds_evaluation_sections.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_enable_cds_evaluation_sections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ab83db1899129122e1e0acd04e0b4497518a366001b397da121951d59c9664
description: Prevent reviewer bias and protect evaluation data by enabling Compliant Data Sharing (CDS) for the Application Form Evaluation Section entity. Assign reviewers as participants on individual evaluation sections so each reviewer sees only the sections relevant to their role.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Control Reviewer Access to Evaluation Sections with Compliant Data Sharing

Prevent reviewer bias and protect evaluation data by enabling Compliant Data Sharing (CDS) for the Application Form Evaluation Section entity. Assign reviewers as participants on individual evaluation sections so each reviewer sees only the sections relevant to their role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6553e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6553e67 ">To enable Compliant Data Sharing for an entity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6553e67 ">IndustriesConfigCompliantDataSharing permission and TrackApplicationsUser
              permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6553e67 ">To use Compliant Data Sharing as a reviewer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6553e67 ">IndustriesUseCompliantDataSharing permission, TrackApplicationsUser permission,
              and the TrackApplications or Grantmaking Application Management by Internal User
              permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6553e67 ">To participate as an external or Experience Cloud reviewer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6553e67 ">Customer Community Plus or Partner Community license and the Grantmaking
              Application Review External permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, enable Track Applications for your org and Compliant Data Sharing. To enable Track Applications, see [Turn on Track Applications](https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_track_applications.htm&language=en_US). To enable Compliant Data Sharing at the org level, see [Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&language=en_US)

1. Enable Compliant Data Sharing for the Application Form Evaluation Section entity. Enabling CDS automatically creates the participant layout, list views, and a related list on the Application Form Evaluation Section record.
    1. From Setup, in the Quick Find box, search for and select Object Enablement Settings.
    2. For the Application Form Evaluation Section entity, turn on **Compliant Data Sharing for CRM Users**.
    3. To allow Experience Cloud site users to participate in evaluations, turn on **Compliant Data Sharing for Experience Cloud Users** for the same entity.
        
        Enable site users before you add external participants. See [Set Up a Grantmaking Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantmaking_site.htm&language=en_US).
2. Assign participants to evaluation sections.
    1. From App Launcher, search for and select **Application Form Evaluation Sections** and then select the evaluation record you want to restrict access to.
    2. Go to the Application Form Evaluation Section Participants related list and click **New**.
    3. Specify a user or participant group to assign, select an active role scoped to the Application Form Evaluation Section, set the participant to active, and optionally enter any comments.
    4. Save your changes.