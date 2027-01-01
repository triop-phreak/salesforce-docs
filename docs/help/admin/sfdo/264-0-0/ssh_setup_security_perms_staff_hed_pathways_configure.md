---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c005694a791e6b9f5d5dda608271b3010ce82da4b4b01276b085ce0439c811d
title: Configure Support Staff Permissions for Pathways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_perms_staff_hed_pathways_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7827ea55e5c67fe907f62e9beb0e7c5b23d94cbd4655829e6a5741ea1639afe2
description: Give support staff the object and field permissions they need to use Pathways in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Configure Support Staff Permissions for Pathways

Give support staff the object and field permissions they need to use Pathways in Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Learn About Support Staff Permissions for Pathways](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Make sure your support staff and System Administrators have the access they need to the objects and fields used specifically by Pathways.
- **[Course Bookmark Permissions for Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Course Bookmark object for your support staff.
- **[Personal Program Plan Permissions for Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Personal Program Plan object for your support staff.
- **[Personal Program Plan Course Permissions for Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Personal Program Plan Course object for your support staff.
- **[Personal Program Plan Term Permissions for Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Personal Program Plan Term object for your support staff.
- **[Plan Requirement Permissions for Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Plan Requirement object for your support staff.
- **[Program Plan Permissions for Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Program Plan object for your support staff.

## Learn About Support Staff Permissions for Pathways

Make sure your support staff and System Administrators have the access they need to the objects and fields used specifically by Pathways.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)

Tip Setting all permissions correctly is essential, but pay especially close attention to setting field permissions. If field permissions are incorrect, support staff members are likely to encounter errors using the app. It's easy to overlook a field, and tracking down the source of errors can be tricky and time-consuming. So double-check your field permissions—or better yet, triple-check them.

Pathways also needs access to some fields on some Salesforce and Student Success Hub objects. For details, see [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.").

## Course Bookmark Permissions for Support Staff

Configure the required permissions for the Course Bookmark object for your support staff.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e176">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e182">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e176 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e176 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e176 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e176 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e275">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e281">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e287">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e275 ">
                  <p style="margin-bottom:0;">Bookmark Type</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e281 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e287 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e275 ">
                  <p style="margin-bottom:0;">Bookmarked For</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e281 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e287 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e275 ">
                  <p style="margin-bottom:0;">Course</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e281 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e287 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Personal Program Plan Permissions for Support Staff

Configure the required permissions for the Personal Program Plan object for your support staff.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e404">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e410">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e404 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e404 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e404 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e404 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e503">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e509">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e515">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e503 ">
                  <p style="margin-bottom:0;">Assigned To</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e509 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e515 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Personal Program Plan Course Permissions for Support Staff

Configure the required permissions for the Personal Program Plan Course object for your support staff.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e589">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e595">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e589 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e589 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e589 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e589 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e688">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e694">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e700">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e688 ">
                  <p style="margin-bottom:0;">Course</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e694 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e700 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e688 ">
                  <p style="margin-bottom:0;">Credit Hours</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e694 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e700 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e688 ">
                  <p style="margin-bottom:0;">Placeholder Name</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e694 ">√</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e700 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e688 ">
                  <p style="margin-bottom:0;">Sort Order</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e694 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e700 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Personal Program Plan Term Permissions for Support Staff

Configure the required permissions for the Personal Program Plan Term object for your support staff.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e826">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e832">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e826 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e832 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e826 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e832 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e826 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e832 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e826 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e832 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e925">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e931">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e937">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e925 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e931 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e937 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e925 ">
                  <p style="margin-bottom:0;">Term</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e931 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e937 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Plan Requirement Permissions for Support Staff

Configure the required permissions for the Plan Requirement object for your support staff.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1032">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1038">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1032 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1038 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1032 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1038 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1032 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1038 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1032 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1038 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1122">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1128">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1134">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Category</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Course</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Credits</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Plan Requirement</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Program Plan</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1122 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1128 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1134 ">

                </td>

              </tr>
            </tbody>
          </table>

## Program Plan Permissions for Support Staff

Configure the required permissions for the Program Plan object for your support staff.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1315">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1321">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1315 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1321 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1315 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1321 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1315 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1321 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1315 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1321 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1405">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1411">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44733e1417">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1405 ">
                  <p style="margin-bottom:0;">Account</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1411 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1417 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1405 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1411 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1417 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1405 ">
                  <p style="margin-bottom:0;">Total Required Credits</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1411 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44733e1417 ">

                </td>

              </tr>
            </tbody>
          </table>