---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a219d141a4ad06bde7c76936fa29ec258b05885de59476cc537e711060864b82
title: Assign the Admissions Connect Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_security_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_security_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95b931f641e3e0c9d521d05f00310b0b6a49f300098b27a0b1356ea6e5efb7f
description: Admissions Connect provides permission sets to help you manage access to objects, fields, and the app. Permission sets are additive—they only grant access, they can’t take it away. You can assign multiple permission sets as needed, and it doesn't matter what profile a user has. Keep in mind that Users can have only one profile, but they can have multiple permission sets.
products:
  - Education
release: "264"
---
# Assign the Admissions Connect Permission Sets

Admissions Connect provides permission sets to help you manage access to objects, fields, and the app. Permission sets are additive—they only grant access, they can’t take it away. You can assign multiple permission sets as needed, and it doesn't matter what profile a user has. Keep in mind that Users can have only one profile, but they can have multiple permission sets.

- **[Learn About the Different Permission Sets](https://help.salesforce.com/s/articleView?id=sfdo.ac_security_permission_sets.htm&release=264.0.0&type=5)**  
    To use Admissions Connect, each user must be granted these permission sets.
- **[Assign a Permission Set](https://help.salesforce.com/s/articleView?id=sfdo.ac_security_permission_sets.htm&release=264.0.0&type=5)**  
    Assign the Admissions Connect - Access permission set first. This permission set assigns the Admissions Connect permission set license, which is required to assign the other Admissions Connect permission sets.
- **[Permission Set Considerations](https://help.salesforce.com/s/articleView?id=sfdo.ac_security_permission_sets.htm&release=264.0.0&type=5)**  
    Users with a Salesforce Platform license must also be assigned the Lightning Console permission set license to access Admissions Connect.

## Learn About the Different Permission Sets

To use Admissions Connect, each user must be granted these permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:20%">
            <col style="width:30%">
            <col style="width:30%">
            <col style="width:20%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20362e99">Permission Set</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20362e102">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20362e105">Required?</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20362e108">Package Considerations</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">ActionPlans</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Provides access to the Action Plan functionality.</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e105 ">Required for all Users.</td>

              <td data-label="Package Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e108 ">Managed</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">Document Checklist</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Provides access to the Document Checklist functionality. </td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e105 ">Required for all Users.</td>

              <td data-label="Package Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e108 ">Managed</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">Admissions Connect - Access</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Assigns the Admissions Connect permission set license.</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e105 ">Required for all Users.</td>

              <td data-label="Package Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e108 ">Managed</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">Admissions Connect - Access Apex Classes for Applications</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Provides access to the Apex classes needed to verify and review applications.</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e105 ">
                <p>Required for all admissions staff and external reviewers.</p>
                <p style="margin-bottom:0;">Applicants don't need this permission set because Apex class access is provided in the Admissions Connect - Submit Applications permission set.</p>
              </td>

              <td data-label="Package Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e108 ">Managed</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 "> <a href="https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&amp;release=264.0.0&amp;type=5" title="Review the permission sets that are required for each role in your institution.">Admissions Connect - Set Up and Manage</a>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Allows directors, strategic leaders, or IT admins to set up and configure application requirements.</td>

              <td data-label="Required?" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d20362e105 ">Only <em>one</em> of these role-based permission sets is required. You can also&nbsp; assign multiple role-based permission sets, if needed. </td>

              <td data-label="Package Considerations" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d20362e108 ">Unmanaged</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">
                <a href="https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&amp;release=264.0.0&amp;type=5" title="Review the permission sets that are required for each role in your institution.">Admissions Connect - Review Applications for Internal Users</a>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Allows internal Users to review applications.</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">
                <a href="https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&amp;release=264.0.0&amp;type=5" title="Review the permission sets that are required for each role in your institution.">Admissions Connect - Review Applications for External Users</a>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Allows external reviewers, such as alumni, to review applications in a portal.</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">
                <a href="https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&amp;release=264.0.0&amp;type=5" title="Review the permission sets that are required for each role in your institution.">Admissions Connect - Verify Applications</a>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Allows Users to verify applications.</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">
                <a href="https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&amp;release=264.0.0&amp;type=5" title="Review the permission sets that are required for each role in your institution.">Admissions Connect - Recruit Applicants</a>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Allows Users to recruit applicants. </td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">
                <a href="https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&amp;release=264.0.0&amp;type=5" title="Review the permission sets that are required for each role in your institution.">Admissions Connect - Submit Applications</a>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Allow applicants to view their applications in a portal.</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e99 ">Admissions Connect - Access Apex Classes for Document Verification</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e102 ">Provides access to the Apex classes needed to verify application documents.</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e105 ">Optionally assign this permission set to Users who verify application documents.</td>

              <td data-label="Package Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d20362e108 ">Managed</td>

            </tr>
          </tbody>
        </table>

## Assign a Permission Set

Assign the Admissions Connect - Access permission set first. This permission set assigns the Admissions Connect permission set license, which is required to assign the other Admissions Connect permission sets.

1. From Setup, search for and then select **Permission Sets**.
2. Select the permission set that you want to assign to Users.
3. Click **Manage Assignments**, then **Add Assignments**.
4. Select the checkboxes next to the appropriate Users, and click **Assign**.

## Permission Set Considerations

Users with a Salesforce Platform license must also be assigned the Lightning Console permission set license to access Admissions Connect.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_important.png)

Important Some of the Admissions Connect permission sets are managed, others are not. You receive updates to the managed permission sets automatically when the package is updated in your org. However, unmanaged Admissions Connect permission sets aren't updated automatically. You can clone the unmanaged permission sets, use them as-is, or customize them for your institution. Then use the information in [Admissions Connect Permission Set Details](https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&release=264.0.0&type=5 "Review the permission sets that are required for each role in your institution.") to keep them up-to-date. Also note that managed permission sets can't be deleted, unless we delete them from the package first.

You can't give Users with a Salesforce Platform license access to the Document Checklist Item object. These Users can see documents in the Admissions Connect components, but can't access the Document Checklist Item record detail pages. For details about which Admissions Connect permission sets include object permission for Document Checklist Items, see [Admissions Connect Permission Set Details](https://help.salesforce.com/s/articleView?id=sfdo.ac_permset_ref.htm&release=264.0.0&type=5 "Review the permission sets that are required for each role in your institution."). If your admissions staff are using Salesforce licenses instead, consider updating your permission sets to include Read access to the Document Checklist Item object.

In order for Users to see data in the Admissions Connect components, give them the necessary permissions to all the fields and objects used to show data. For example, to show data from an applicant's Education History records, give your staff Read permission on the Education History object and on the fields in the field set specified by the matching Application Material Type record. Likewise, to show that same data to applicants in a portal, they also need Read (and potentially Edit) permission on the Education History object and fields, too.

We recommend that only the Admissions Connect administrator or administrative staff have Edit access to these fields:

- Application JSON field on Applications—This field might contain PII (personally identifiable information).
- Due Date on Application Reviews—This field is typically defined by administrative staff only.