---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bccff2fc6aa5af8679fcd7f29dd05a7a0a9f816e81a7a2a29c8955853a4ef32
title: Set Up Electronic Verification Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_electronic_verification_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_electronic_verification_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11ccb8debe7f8689d8c2194dac2ff9e8960aa794a87edf30108cbd93db001ebd
description: Set up electronic verification request for your reps to verify patient's benefits electronically by using External Client app, MuleSoft integration, and Integration Defintions.
products:
  - Life Sciences
release: "264"
---
# Set Up Electronic Verification Request

Set up electronic verification request for your reps to verify patient's benefits electronically by using External Client app, MuleSoft integration, and Integration Defintions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

## Grant Read Access to Integration Provider Definition Object

Pharmacy Benefits Verification uses Data Consumption Framework that enables your patient services reps to access data from external systems without leaving Salesforce while verifying benefits electronically. Grant read access on the Integration Provider Definitions object to your patient services reps profile.

To grant read access to the Integration Provider Definitions object, see [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).

## Create an External Client App

Use an external client app to connect your Salesforce org with the external application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102533e112">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102533e112 ">To create an external client app:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102533e112 ">
                  <p>Health Cloud Starter (for Life Sciences Cloud) OR Health Cloud Foundation (for Health
                    Cloud) permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Manage Pharmacy Benefits Verification permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

To connect your Salesforce org with external third-party clearing houses, [create a local external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5&language=en_US).

## MuleSoft Direct Integration

To address end-to-end business needs, integrate Salesforce apps with external systems by using Integration Solutions with MuleSoft Direct.

[Get Started with MuleSoft Direct for Life Sciences Cloud](https://developer.salesforce.com/docs/industries/lifesciences/guide/get-started.html).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important The third-party clearing house that you're trying to integrate with must be FHIR-compliant, and should expose FHIR endpoints for sending the RTPBC Request Bundle and receiving RTPBC Claim Response.

## Create an Integration Definition

Use Integration Definitions to quickly set up integrations with different external endpoints by using a low code interface. Create integration definitions for Apex classes that are used to integrate third-party systems. The Integration Procedures of the provider process call these integration definitions instead of directly pointing to the Apex classes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102533e211">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102533e211 ">To create an integration definition:</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102533e211 ">
                  <p>Health Cloud Starter (for Life Sciences Cloud) OR Health Cloud Foundation (for
                    Health Cloud) permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Manage Pharmacy Benefits Verification
                    permission set</p>
                </td>
              </tr>
            </tbody>
          </table>

Before you create an integration definition, make sure you copy the named credential that's auto created after you deploy the Patient Services Benefits application during MuleSoft Direct integration. Find the named credential in the {MuleSoft Application Name}\_psp\_benefits\_verification\_api\_impl\_Life Sciences format.

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. For Type, select **Apex Defined**.
4. For Name, enter CHAPI.
5. For Developer Name, enter CHAPI.
6. For Apex class, select **lifesciences\_psp\_pbv\_flows.ClearingHouseIntegrationService** .
7. For Attribute Value, enter the named credential that you copied from Setup.

#### See Also

- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&language=en_US)
- [Data Consumption Framework](https://help.salesforce.com/s/articleView?id=ind.consumption_framework.htm&language=en_US)