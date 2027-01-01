---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c6ac96ae3fd083915bcfdf2880864d598c084ff3a8b1fd6d5d2d4197ff24dde
title: Configure Prerequisites for Application Screening with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_application_screening_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_application_screening_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ff08adbe960b3b754227853c48f8b29bf786ecd69456cf5ae6b7ec34073b1b
description: Before you set up the agent to assist recruiters with application screening, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Application Screening with Agentforce

Before you set up the agent to assist recruiters with application screening, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Set Up Talent Recruitment Management

See [Talent Recruitment Management](https://help.salesforce.com/s/articleView?id=ind.psc_talent_recruitment_management.htm&language=en_US).

## Assign Admin and Recruiter Permissions

1. Assign these permission sets to users who set up Application Screening with Agentforce.
    1. Prompt Template Manager
    2. Talent Recruitment Management Specialist Access
2. Assign these permission sets to recruiters who interact with the Application Screening agent.
    1. Agentforce for Public Sector
    2. Prompt Template User
    3. Talent Recruitment Management Specialist Access

## Enable Features for Application Screening with Agentforce.

See [Enable Features for Talent Recruitment Management with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_candidate_sourcing_with_agentforce.htm&release=264.0.0&type=5).

## Set Field-Level Security for Application Form Evaluation

Give the recruiter and hiring manager profiles access to the fields of the Application Form Evaluation object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46275e181">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46275e181 ">
                <p style="margin-bottom:0;">To set field-level security:</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46275e181 ">
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in Object Manager, select **Application Form Evaluation**.
2. Click **Fields & Relationships**.
3. Click a field name and then click **Set Field-Level Security**.
4. For the HR User and Employee User profiles, select **Visible**, and then save your changes.
5. Repeat these steps for all the fields.

#### See Also

- [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)