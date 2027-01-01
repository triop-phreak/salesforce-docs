---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81fc8b84c37feb1d73c4a83c5a0f2fb31763998a470a4bb712bc32035accd511
title: Assign Alert and Success Plan Record Types to Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_assign_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_assign_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42699028e48367c410c63f858512b84236fb4546afa0c4ae53665b4e738b8c04
description: Give staff and admins access to record types needed to work with Alerts and Success Plans in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Assign Alert and Success Plan Record Types to Profiles

Give staff and admins access to record types needed to work with Alerts and Success Plans in Student Success Hub.

- **[Assign the Student Record Case Record Type to Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_assign_record_types.htm&release=264.0.0&type=5)**  
    Student Record Cases represent students' unified records. In Student Success Hub, this Case record type acts as a container for all of a student's support interactions, such as Alerts and Success Plans.
- **[Assign Alert Record Types to Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_assign_record_types.htm&release=264.0.0&type=5)**  
    Alert record types determine the types of Alerts that support staff can create. Whether you use Student Success Hub's preconfigured record types or create custom record types, make sure to assign them to the appropriate support staff and System Administrator profiles.
- **[Assign Success Plan and Success Plan Template Record Types to Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_assign_record_types.htm&release=264.0.0&type=5)**  
    Success Plan and Success Plan Template record types determine the types of Success Plans that support staff can create. Whether you use Student Success Hub's preconfigured record types or create custom record types, make sure to assign them to the appropriate profiles, with the appropriate page layout assignments and default record type for each.

## Assign the Student Record Case Record Type to Profiles

Student Record Cases represent students' unified records. In Student Success Hub, this Case record type acts as a container for all of a student's support interactions, such as Alerts and Success Plans.

Before you create data for individual students, make sure the Student Record Case record type is assigned to the profile responsible for creating Student Record Cases, such as the System Administrator profile. We recommend making it the default record type, too.

Student Success Hub assigns the Student Record Case record type to the support staff and System Administrator profiles it installs.

1. From Setup, search for and then select **Profiles**.
2. Click the profile for the users responsible for creating Student Record Cases. For example, click **System Administrator**.
3. Click **Object Settings**, click the **Cases** object, then click **Edit**.
4. Select **Assigned Record Types** and **Default Record Type** for the Student Record record type.
5. Save your changes.

## Assign Alert Record Types to Profiles

Alert record types determine the types of Alerts that support staff can create. Whether you use Student Success Hub's preconfigured record types or create custom record types, make sure to assign them to the appropriate support staff and System Administrator profiles.

Student Success Hub assigns the default Alert record types to the support staff and System Administrator profiles it installs.

1. From Setup, search for and then select **Profiles**.
2. Click your support staff profile.
3. Click **Object Settings**, click the **Alerts** object, then click **Edit**.
4. Assuming you're using the default record types included with Student Success Hub, assign them as shown in the table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e203">
                    <p style="margin-bottom:0;">Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e209">
                    <p style="margin-bottom:0;">Page Layout Assignment</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d47753e215">
                    <p style="margin-bottom:0;">Assigned Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d47753e221">
                    <p style="margin-bottom:0;">Default Record Type</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">Academic</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">(K-12 only) Attendance</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">(K-12 only) Behavior</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">Career</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">Financial Aid</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">Health</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e203 ">
                    <p style="margin-bottom:0;">Housing</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e209 ">
                    <p style="margin-bottom:0;">Alert Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e215 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e221 ">&nbsp;</td>

                </tr>
              </tbody>
            </table>
5. Save your changes, and repeat for the System Administrator profile.

## Assign Success Plan and Success Plan Template Record Types to Profiles

Success Plan and Success Plan Template record types determine the types of Success Plans that support staff can create. Whether you use Student Success Hub's preconfigured record types or create custom record types, make sure to assign them to the appropriate profiles, with the appropriate page layout assignments and default record type for each.

Student Success Hub assigns the Success Plan and Success Plan Template record types to the support staff, System Administrator, and student profiles it installs.

1. From Setup, search for and then select **Profiles**.
2. Click your support staff profile.
3. Click **Object Settings**, click the **Success Plans** object, then click **Edit**.
4. Assuming you're using the default record types, assign them as shown in the table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e476">
                    <p style="margin-bottom:0;">Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e482">
                    <p style="margin-bottom:0;">Page Layout Assignment</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d47753e488">
                    <p style="margin-bottom:0;">Assigned Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d47753e494">
                    <p style="margin-bottom:0;">Default Record Type</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">Academic</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e494 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">(K-12 only) Attendance</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e494 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">(K-12 only) Behavior</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e494 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">Career</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e494 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">Financial Aid</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e494 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">Health</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e494 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e476 ">
                    <p style="margin-bottom:0;">Housing</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e482 ">
                    <p style="margin-bottom:0;">Success Plan Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e488 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e494 ">&nbsp;</td>

                </tr>
              </tbody>
            </table>
5. Save your changes and then apply the same record types to the Success Plan Templates object for the support staff profile, as shown in the table. _It's important that your Success Plan and Success Plan Template record types match—otherwise, your templates won't work._
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e699">
                    <p style="margin-bottom:0;">Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e705">
                    <p style="margin-bottom:0;">Page Layout Assignment</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d47753e711">
                    <p style="margin-bottom:0;">Assigned Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d47753e717">
                    <p style="margin-bottom:0;">Default Record Type</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">Academic</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e717 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">(K-12 only) Attendance</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e717 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">(K-12 only) Behavior</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e717 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">Career</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e717 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">Financial Aid</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e717 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">Health</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e717 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e699 ">
                    <p style="margin-bottom:0;">Housing</p>
                  </td>

                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e705 ">
                    <p style="margin-bottom:0;">Success Plan Template Layout</p>
                  </td>

                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d47753e711 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>

                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e717 ">&nbsp;</td>

                </tr>
              </tbody>
            </table>
6. Repeat for the System Administrator and student profiles as appropriate for your org.