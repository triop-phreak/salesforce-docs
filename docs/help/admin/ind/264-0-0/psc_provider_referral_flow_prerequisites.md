---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab953ef822388f486a1a8460cd28e16a7f5d9270c3dc2928da51e968418a1cae
title: Provider Referral Guided Flow Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_provider_referral_flow_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_provider_referral_flow_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fc533795270efb11637c92ff1aa7bdd7fc5aaca4d2563a958e309bbc077654e
description: Before you set up the provider referral guided flow in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Provider Referral Guided Flow Prerequisites

Before you set up the provider referral guided flow in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Person Accounts

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52209e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e84 ">To enable person accounts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e84 ">Customize Application AND View All Profiles</td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important You can’t turn off Person Accounts after they’re enabled. Before enabling Person Accounts, use a sandbox to preview how they affect your Salesforce org.

1. From Setup, in the Quick Find box, enter Person Accounts, and then select **Person Accounts**.
2. Acknowledge the implications of using person accounts.
3. Verify that the Account object has at least one record type.
4. Verify that user profiles that have Read permission on Accounts also have Read permission on Contacts.
5. Set the org-wide default sharing for Contacts to **Controlled by Parent** or set the sharing settings for Accounts and Contacts to **Private**.
6. Turn on Person Accounts.
    
    Salesforce creates the person account record type. If needed, create additional record types for Person Accounts.
7. Assign the person account record type to user profiles.

## Enable Standard Omnistudio Runtime

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52209e195">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e195 ">To enable Omnistudio settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e195 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

To enable standard Omnistudio runtime, turn off the Omnistudio managed package runtime.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **Omnistudio Settings**.
2. Disable Managed Package Runtime.

## Enable Provider Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52209e265">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e265 ">To enable provider management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e265 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Provider Management, and then select **Provider Management Settings**.
2. Turn on Provider Management: Let users manage a network of providers, their facilities, and their specialties.
3. Turn on View Healthcare Details: Let users see healthcare-specific details for providers.

## Enable Case Referrals

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52209e335">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e335 ">To enable case referrals:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52209e335 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Case Referrals Settings**.
2. Turn on Create and manage referrals.

## Assign Permissions for Provider Referral Flow

1. Assign these permission sets to admins who configure the provider referral flow.
    
    - Case Referral
    - Criteria-Based Search and Filter
    - OmniStudio Admin
    - Program and Benefit Management Access
    - Provider Management Access
    - Public Sector Access
    - Data Pipelines Base User
    
    Alternatively, assign the admins the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features that the admins can set up for users.
2. Assign these permission sets to caseworkers who use the provider referral flow.
    
    - Case Referral
    - Criteria-Based Search and Filter
    - OmniStudio User
    - Program and Benefit Management Access
    - Provider Management Access
    - Public Sector Access
    
    Alternatively, assign the users the Social\_Program\_Management\_Caseworker permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").