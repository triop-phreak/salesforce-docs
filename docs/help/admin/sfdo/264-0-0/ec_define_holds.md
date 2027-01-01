---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48b099477e6610a5415381db0dafb0af727ce69aaa32b351f25485c242f7305a
title: Define Holds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_define_holds.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_define_holds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02fbf1d901efcf3eaa1dd3c2d9d4ecb7ad36a773bdd007aa2810f8a6f2289574
description: Create a regulatory code record to define a hold. The guided setup for hold definitions ties the authorities, regulation clauses, and action plan templates into one hold definition.
products:
  - Education
release: "264"
---
# Define Holds

Create a regulatory code record to define a hold. The guided setup for hold definitions ties the authorities, regulation clauses, and action plan templates into one hold definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud license and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161649e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161649e71 ">To define holds:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161649e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161649e71 ">To edit objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161649e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Regulatory Codes**.
2. Click **New from Wizard**.
3. Enter a name, the subject, and a description.
    
    For example, enter Academic Standing Hold as the name and Restrict student from course registration as the subject. Enter a description of the specific violation, if necessary.
4. Select a regulatory authority.
    
    For example, select **Office of the Registrar**.
5. Select a value from the picklist that you defined for Regulatory Code as the type.
    
    The Type value must match the Scope value of the regulation record that you created earlier for data preparation. See [Prepare the Data for Holds](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_holds.htm&release=264.0.0&type=5 "Create records that populate the reasons, restrictions, and resolutions of your holds.").
6. Set the effective start and end dates and times.
    
    Typically, the effective period is the academic year.
7. Click **Next**.
8. Select all the reason-restriction pairs that apply to this hold.
    
    Make sure that regulation clauses are active during the hold’s effective period.
9. Click **Next**.
10. Select an action plan and assign it to the hold.
    
    If you don’t require the students to act on this hold, select **No Actions Needed**. For example, the registrar’s office places a hold on a student because it’s waiting for an external organization to act, such as a transcript from an international institution.
11. If you want to remove this hold automatically when it expires, turn on Automatic Resolution.
12. Save your changes.

Review the description, reasons, restrictions, and resolution tasks in the Hold Summary tab.