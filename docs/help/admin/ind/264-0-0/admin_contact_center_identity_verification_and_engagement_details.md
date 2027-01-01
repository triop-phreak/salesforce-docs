---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b11a85c63cc9577670768813e891d4a19c1561b93f6a922de3b43be47cefaec7
title: Identity Verification and Engagement Details in the Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_identity_verification_and_engagement_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_identity_verification_and_engagement_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4542cb7b69afdd2ba6d78ef5bf3315faed551ea57e2d6fb75b78c33f2c213d55
description: Help contact center agents confirm a member’s identity and capture engagement details such as the reason for a call by using Identity Verification.
products:
  - Health
release: "264"
---
# Identity Verification and Engagement Details in the Contact Center

Help contact center agents confirm a member’s identity and capture engagement details such as the reason for a call by using Identity Verification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102706e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e66 ">To set up Identity Verification</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e66 ">Industries Service Excellence permission set</td>

          </tr>
        </tbody>
      </table>

The Contact Center integrates directly with Computer Telephony Integration (CTI) so that contact center agents can validate a caller’s identity in real time.

Identity verification in the Contact Center uses the Verify Customer Identity flow template to confirm identifiers and log the call details, including the topics discussed. The flow also includes the Verify Linked Customer Identity subflow that helps agents perform additional levels of verification. Verify Linked Customer Identity lets users confirm the member’s account number, postal code, phone number, and so on. The details of the interaction are stored in Engagement Interaction, Engagement Attendee, and the Engagement Topic records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Identity Verification is built on the Identity Verification Process Definition, Identity Verification Process Detail, and Identity Verification Process Field objects. The Identity Verification Process Definition object represents the definition of the identity verification process. Use the Identity Verification Process Detail object to configure the search function and set the minimum number of additional verifying questions. Use the Identity Verification Process Field object to configure the questions or criteria for verifying the identity of a caller.

You can customize the out-of-the-box identity verification flow to suit your needs. Add required and optional fields to verify or use different search criteria to find the account to verify. To customize the flows:

1. Set up [Identity Verification Process Definition](https://help.salesforce.com/s/articleView?id=ind.define_the_link_between_identity_verification_process_configuration_and_flow.htm&type=5&language=en_US) records to link the process configuration to the flow.
2. Set up [Identity Verification Process Detail](https://help.salesforce.com/s/articleView?id=ind.set_up_search_and_the_minimum_number_of_additional_verifiers_for_identity_verification.htm&type=5&language=en_US) records to search objects for verification or change the number of additional verifiers. For example, enable the identity verification flow to search for member details in the Contact object.
3. Set up [Identity Verification Process Fields](https://help.salesforce.com/s/articleView?id=ind.set_up_fields_for_search_and_verification.htm&type=5&language=en_US) records to customize fields that appear in search results. For example, to check if the patient is an active member, add the IsActive field to the list of optional verifiers.
4. To configure a new flow, [customize the Verify Customer Identity flow](https://help.salesforce.com/s/articleView?id=ind.make_the_verify_customer_identity_flow_available_to_users.htm&type=5&language=en_US) template.

#### See Also

- [Verify the Member’s Identity and Capture Engagement Details in the Contact Center](https://help.salesforce.com/s/articleView?id=ind.contact_center_verify_identity_and_capture_engagement_details.htm&type=5&language=en_US)
- [Health Cloud Developer Guide: IdentityVerificationProcDef](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_identityverificationprocdef.htm)
- [Health Cloud Developer Guide: IdentityVerificationProcDtl](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_identityverificationprocdtl.htm)
- [Health Cloud Developer Guide: IdentityVerificationProcFld](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_identityverificationprocfld.htm)