---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deea84d13a0ac85e7d29705837725cc2a8f5fe9124249545377b1efbc855945d
title: Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_per_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_per_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce22f0a9fc6eb3e678dd74ce7b96e310a274cc15d78144052ff3a46707536d78
description: Extend user access to the nonprofit Case Management managed package features by using permission sets.
products:
  - Nonprofit
release: "264"
---
# Permission Sets

Extend user access to the nonprofit Case Management managed package features by using permission sets.

Users can have only one profile, but they can have multiple permission sets. You can assign permission sets to any user, regardless of their profile. And permission sets are additive, so if you have staff who manage programs and also do casework, you can assign multiple permission sets as needed.

- **[Case Management Permission Sets](https://help.salesforce.com/s/articleView?id=sfdo.cm_per_sets.htm&release=264.0.0&type=5)**  
    Learn about the permission sets that are included with the Case Management managed package.
- **[A Note About Open Orgs](https://help.salesforce.com/s/articleView?id=sfdo.cm_per_sets.htm&release=264.0.0&type=5)**  
    If all users with a login to your org can see all of the data, you have what's called an open org. We recommend you use security and sharing settings to allow specific users to see records or fields, based on criteria you specify.
- **[Assign Permission Sets](https://help.salesforce.com/s/articleView?id=sfdo.cm_per_sets.htm&release=264.0.0&type=5)**  
    Assign permission sets to give users access to the Case Management records and objects.
- **[Understand Access to Records](https://help.salesforce.com/s/articleView?id=sfdo.cm_per_sets.htm&release=264.0.0&type=5)**  
    Understand how to use sharing rules to expand access to additional groups of users.

## Case Management Permission Sets

Learn about the permission sets that are included with the Case Management managed package.

Case Management includes these permission sets:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18491e109">
                <p style="margin-bottom:0;">Permission Set</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18491e115">
                <p style="margin-bottom:0;">Access</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18491e121">
                <p style="margin-bottom:0;">Assign To</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 "> ActionPlans</td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li> Read on Action Plans and Action Plan Templates</li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 ">Anyone who needs to view Action Plans or Action Plan Templates</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 "><span id="cm_permission_sets__guid-64d46a05-86fb-40a5-a85c-08f11dd5bf80"><a name="cm_permission_sets__guid-64d46a05-86fb-40a5-a85c-08f11dd5bf80"><!-- --></a>Case Management</span>: Manage</td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li>
                    <p>Access to the <span id="cm_permission_sets__guid-86a2105a-ca85-4327-82b2-5b52cbe695da"><a name="cm_permission_sets__guid-86a2105a-ca85-4327-82b2-5b52cbe695da"><!-- --></a>Case Management</span> app</p>
                  </li>

                  <li>
                    <p>Create, Read, Edit, and Delete on Action Items, Action Item Templates, Assessments, Case Plans, Client Alerts, Client Note Relationships, Client Notes, Goal Action Item Templates, Goals, Goal Templates objects and fields</p>
                  </li>

                </ul>
                <ul>
                  <li>
                    <p>Access to the <span id="cm_permission_sets__guid-0ab6eff0-5a27-496d-a8be-102086feafbb"><a name="cm_permission_sets__guid-0ab6eff0-5a27-496d-a8be-102086feafbb"><!-- --></a>Case Management</span> app</p>
                  </li>

                  <li>
                    <p>Create, Read, Edit, and Delete on Action Items, Action Item Templates, Assessments, Case Plans, Client Alerts, Client Note Relationships, Client Notes, Goal Action Item Templates, Goals, Goal Templates objects and fields</p>
                  </li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 "><span id="cm_permission_sets__guid-8cace8a7-17af-4f2a-b3d5-d78df033a6be"><a name="cm_permission_sets__guid-8cace8a7-17af-4f2a-b3d5-d78df033a6be"><!-- --></a>Salesforce</span> Admin or Program Manager</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 ">
                <p style="margin-bottom:0;"><span id="cm_permission_sets__guid-e81781f3-78ff-4931-bbdb-e64b2814aa66"><a name="cm_permission_sets__guid-e81781f3-78ff-4931-bbdb-e64b2814aa66"><!-- --></a>Case Management</span>: Deliver</p>
              </td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li>
                    <p>Access to the <span id="cm_permission_sets__guid-cf5754b0-ba92-4f27-bbff-7b82c175e461"><a name="cm_permission_sets__guid-cf5754b0-ba92-4f27-bbff-7b82c175e461"><!-- --></a>Case Management</span> app</p>
                  </li>

                  <li>
                    <p>Create, Read, Edit, and Delete on Action Items, Assessments, Case Plans, Client Alerts, Client Note Relationships, Client Notes, Goals,Intakes, and Service Deliveries</p>
                  </li>

                  <li>
                    <p>Read on Action Item Templates and Goal Templates</p>
                  </li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 ">
                <p style="margin-bottom:0;">Case Manager</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 ">
                <p style="margin-bottom:0;"><span id="cm_permission_sets__guid-2df1c262-1801-423c-8b68-e63fbbdd86ea"><a name="cm_permission_sets__guid-2df1c262-1801-423c-8b68-e63fbbdd86ea"><!-- --></a>Case Management</span>: View</p>
              </td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li>
                    <p>Access to the <span id="cm_permission_sets__guid-973bbe3d-9269-42f3-84f3-f2a08e2d178f"><a name="cm_permission_sets__guid-973bbe3d-9269-42f3-84f3-f2a08e2d178f"><!-- --></a>Case Management</span> app</p>
                  </li>

                  <li>
                    <p>Read on Action Items, Action Item Templates, Assessments, Case Plans, Client Alerts, Client Note Relationships, Client Notes, Goals, Goal Templates,Intakes, and Service Deliveries </p>
                    <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png" alt="Note"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If a user is assigned the Case Management: View permission set, they will not have access to the Client Notes tab. This behavior is by design and will be revisited in a future release.</div>
                      </div>
                    </div>

                  </li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 ">
                <p style="margin-bottom:0;">Anyone who needs view-only access</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 ">
                <p style="margin-bottom:0;"><span id="cm_permission_sets__pmm"><a name="cm_permission_sets__pmm"><!-- --></a>PMM</span>: Manage</p>
              </td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li>
                    <p>Read, Create, and Edit on Program Cohorts, Program Engagements, Programs, Service Deliveries, and Services objects and fields</p>
                  </li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 ">
                <p>Program Directors</p>
                <p style="margin-bottom:0;">Program Managers</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 ">
                <p style="margin-bottom:0;"><span id="cm_permission_sets__guid-a0721039-e504-4d22-aab1-36dd924a8526"><a name="cm_permission_sets__guid-a0721039-e504-4d22-aab1-36dd924a8526"><!-- --></a>PMM</span>: Deliver</p>
              </td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li>
                    <p>Read access on Program Cohorts, Programs, Service Deliveries, and Services objects and fields</p>
                  </li>

                  <li>
                    <p>Create, Read, and Edit access on Program Engagements and Services Deliveries objects and fields</p>
                  </li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 ">
                <p>Case Managers</p>
                <p style="margin-bottom:0;">Service Providers</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e109 ">
                <p style="margin-bottom:0;"><span id="cm_permission_sets__guid-f3573322-73e5-4f75-8d84-f509ebe70f81"><a name="cm_permission_sets__guid-f3573322-73e5-4f75-8d84-f509ebe70f81"><!-- --></a>PMM</span>: View</p>
              </td>

              <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e115 ">
                <ul>
                  <li>
                    <p>Read access on Program Cohorts, Program Engagements, Programs, Service Deliveries, and Services objects and fields</p>
                  </li>

                </ul>
              </td>

              <td data-label="Assign To" class="slds-cell-wrap" style="vertical-align:top;" headers="d18491e121 ">
                <p style="margin-bottom:0;">Staff who need visibility into program performance and service delivery to clients, such as Executive Directors and Developmental Staff</p>
              </td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_important.png)

Important Case Management and PMM permissions only apply to the custom objects within those applications. To address the object-level security for standard Salesforce objects, such as Account, Contact, and Case, Admins must ensure that Read, Create, Edit, and Delete permissions are assigned to the appropriate profiles to make these permissions work. For more information, see [Control Who Sees What](https://help.salesforce.com/articleview?id=security_data_access.htm&type=5) in Salesforce Help.

If you want to extend access to Case Management or PMM records beyond what's included in the permission sets, we recommend [adding sharing rules](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_sharing_rules.htm&release=264.0.0&type=5 "Some organizations use a model where case managers share ownership of the client relationship. In this model, a variety of case managers deliver services to a client during the service period. Create sharing rules to let different case managers edit a client's case-related data.").

## A Note About Open Orgs

If all users with a login to your org can see all of the data, you have what's called an open org. We recommend you use security and sharing settings to allow specific users to see records or fields, based on criteria you specify.

If all users with a login to your Salesforce org can see all of the data in your org—that is, they can see all the records and fields—you have what's called an "open org." Case Management and PMM permission sets won't limit user access in open orgs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_important.png)

Important Adding Case Management and PMM to an existing NPSP open org results in open access for all users to all case management and program management data.

As an alternative, we recommend you use security and sharing settings to allow specific users to see records or fields, based on criteria you specify. This more secure approach ensures case management client confidentiality, especially if you have general and fundraising staff using NPSP in your org. Assigning the Manage Cases and Manage Programs permissions to your case and management staff will keep your client data visibility restricted.

## Assign Permission Sets

Assign permission sets to give users access to the Case Management records and objects.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. In the Quick Find box, type Permission Sets, then click **Permission Sets**.
3. Select the permission set that you want to assign to users.
4. Click **Manage Assignments**, then **Add Assignments**.
5. Select the checkboxes next to the appropriate users, and click **Assign**.

## Understand Access to Records

Understand how to use sharing rules to expand access to additional groups of users.

You can use sharing rules to expand access to additional groups of users. Each record owner can manually share individual records with other users using the Share button on the record. However, it's often more efficient for an Admin to share records with defined groups of users.

What does this mean for NPSP, PMM, and Case Management?

- Additional permissions may be granted by assigning permission sets to users. In the Case Management app, we have extended permissions to include the Case Management custom objects.
- Access to records a user doesn't own is first assigned by org-wide defaults. In the Case Management app and PMM, these are _public read/write_. This means all users who have access to the objects can view and edit records for those objects. Contacts, Action Item, Client Note Relationship, Goal, and Goal Action Item Template are controlled by the parent. This means a user can view, edit, or delete a record if they can perform the same action on the record to which it belongs. Although these are the default settings, you may not want all users in your org to be able to see or edit records. Take some time to think about your sharing model and decide if you want to make it more restrictive.