---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b93ba7f4fe5730a781806388c78ecb79e352c9a7bed00ba57cce3a8d11c8d0f
title: Set Up Authorized Representative
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_authorized_representative_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c104411cdd0874653eb27b51592b0b58baa711ae33a2c5df4c38e0020d259524
description: Add the Representation pages to your Benefit Assistance Portal site, and connect the consent Omniscripts to your Application Form Framework flow.
products:
  - Public Sector
release: "264"
---
# Set Up Authorized Representative

Add the Representation pages to your Benefit Assistance Portal site, and connect the consent Omniscripts to your Application Form Framework flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32076e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32076e60 ">To set up Authorized Representative:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32076e60 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete the steps in [Enable Benefit Management with Authorized Representative](https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative_prerequisites.htm&release=264.0.0&type=5 "If you use Authorized Representative with Benefit Management, complete these steps first.").

1. Confirm that the site includes the **Representation** navigation item, with the route /representation, and the Authorized Representative View component on the Representation pages.
    
    On the published site, Representation appears in the More menu, and the list page shows People I Represent and People Representing Me.
2. Configure an Application Form Framework flow for benefit intake, and add an Intake Form Section row for each of the two shipped consent Omniscripts.
    
    - Authorized Representative Consent, with Type AuthorizedRepresentative and Subtype AuthorizedRepresentativeConsent
    - Primary Applicant Consent, with Type AuthorizedRepresentative and Subtype PrimaryApplicantConsent

Configure authorization tiers and consent wording. Then tell portal users how to use Apply for Someone Else and the Representation pages.