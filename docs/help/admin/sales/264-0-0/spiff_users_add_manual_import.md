---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cc5b82779ee7d0bccfc340d37378041cd22eedeec8933f54e4d64bb0965ae4b
title: Import Users in Salesforce Spiff Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_add_manual_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_manual_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cad2340c4ca38afcb2ed1655d960dbdd0657980c7bca29fec1c2aef8673b3f2
description: Admins can manually import users in Salesforce Spiff by downloading, modifying, and uploading a template .csv file. You can also add other admins.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Import Users in Salesforce Spiff Manually

Admins can manually import users in Salesforce Spiff by downloading, modifying, and uploading a template .csv file. You can also add other admins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19659e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e77 ">To import users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Data Sources: Edit</li>

                <li>Users: Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note We recommend that you add users from one source only. If you sync user records with a data connector, don't add or supplement those users with uploaded records. Admin users aren’t part of plans or teams, so you don’t need to sync them through connectors. See [Considerations for Adding Users in Salesforce Spiff from Multiple Sources](https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_considerations.htm&release=264.0.0&type=5 "Integrating users into Salesforce Spiff from multiple sources can lead to errors and system disruptions due to the creation of multiple user tables. Managing multiple user tables complicates user management, and plan assignments.").

## Download and Modify the Template

1. From the Admin menu, select **Users**.
2. Click **Upload** in the toolbar.
3. Download and modify the template file with the users you want to add.

The template includes these columns.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:60%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19659e190">Column</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19659e193">Required?</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19659e196">Values</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e190 ">external_id</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e193 ">Required</td>

              <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e196 ">Each entry must be unique. Duplicate entries overwrite the
                existing record. Use the same ID when updating users.</td>

            </tr>
            <tr class="">
              <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e190 ">email</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e193 ">Required</td>

              <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e196 ">Email of the user. You can modify this value after the upload is complete.</td>

            </tr>
            <tr class="">
              <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e190 ">name</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e193 ">Required</td>

              <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e196 ">Name of the user. You can modify this value after the upload is complete.</td>

            </tr>
            <tr class="">
              <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e190 ">role</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e193 ">Required for default roles</td>

              <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e196 ">
                <p>One of the default user roles in Spiff. You can modify this
                  value from the Role Management page after the upload is complete. Use exact spelling.</p>
                <ul>
                  <li>company_admin</li>

                  <li>finance</li>

                  <li>editing_manager</li>

                  <li>manager representative</li>

                  <li>deactivated</li>

                  <li>it_support </li>

                </ul>
                <p>See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">User Roles and Permissions in Salesforce Spiff</a>.</p>
                <p style="margin-bottom:0;">If you’re assigning custom roles, delete this column from the template and use the <samp class="parmname">role_uuid</samp> column instead.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e190 ">role_uuid</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e193 ">Required for custom roles</td>

              <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e196 ">
                <p>The alphanumeric UUID of a custom role that an admin created in Spiff. See <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_custom.htm&amp;release=264.0.0&amp;type=5" title="Fine-tune access for incentive compensation plans and give stakeholders control of specific Salesforce Spiff functionality. If a default Spiff role doesn’t provide the appropriate permissions for a user, create a custom role using a default role as a starting point.">Create a Custom Role in Salesforce Spiff</a>.
                </p>
                <p style="margin-bottom:0;">To find the UUID of a custom role, select the role on the Role Management page and copy the UUID from the page URL, such as <code>e9591490-cd7f-4309-84c7-061fdb6894e6</code>. If you’re assigning default roles, omit this column and use the default <samp class="parmname">role</samp> column instead.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e190 ">preferred_currency_code</td>

              <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e193 ">Optional</td>

              <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e196 ">Use three-letter ISO codes. At least one conversion rate for
                the currency must exist in Spiff, otherwise the record shows an error and the import fails. You can modify this value after the upload is complete. For supported currency codes and information about converting currencies, see <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_currency.htm&amp;release=264.0.0&amp;type=5" title="If your company pays commission in multiple currencies, you can define a primary company currency in Salesforce Spiff and individual reps can specify a preferred currency. To do any calculations with currency amounts, convert amounts to the same currency first. Calculate all rules in the same currency.">Currency in Salesforce Spiff</a>.</td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important When you edit the file, don’t edit the field headers on the template. Make sure that you specified the four required fieldsfor each record. Remember to delete the example records.

## Option 1: Upload the Modified Template

Spiff provides two ways to import the users you added to the template. The quickest option is to upload the modified file in the Users page of the Admin menu. This option maps the records in the .csv file to normalized Spiff user table entries for you. You don't have to specify the data mapping.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note You can’t reference users that you add from the Admin menu in calculated fields or data filters in Designer. To reference users in calculated fields or data filters, add them from the Data Sources tab instead.

1. In the Upload Your Users to Spiff window where you downloaded the template, browse to the file you downloaded and modified.
2. To check for errors, click **File Import Status** in the toolbar.
3. Review and fix any errors, and try the upload again, if necessary.

To edit users later, click **Download** in the toolbar, modify the downloaded .csv file, and upload the modified file. You can modify only email, name, role, role\_uuid, and preferred\_currency\_code values.

## Option 2: Add a Data Source

Alternatively, upload the .csv file through the Data Sources tab. This option requires some extra steps, but you have more control over the precise data mapping in Spiff. Users that you add from the Data Sources tab are available to reference in calculated fields or data filters in Designer.

1. Make sure that the tab in the .csv file where you added user records is named users.
2. Complete the steps in [Upload Data in the Data Sources Page in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_upload.htm&release=264.0.0&type=5 "To manually upload records into Salesforce Spiff, import .xlsx or .csv files that represent users, deals, accounts, or other objects.").
    1. On the Map Tables step, select **users**.
        
        ![Data Import wizard, showing the Map Tables step with the users table selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_users_admin_import.png)
        
        If the users table doesn’t appear, return to the original file and change the tab name to users.
    2. On the Identify Primary Key step, verify that you selected the external\_id field.
    3. On the Configure Fields step, make sure that you map the data to the users table in Spiff. Verify that all fields ‌are string data types.
        
        ![Configure fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_management_manual_import_map.png)

After the upload is successful, each user record appears under Users in the Data Imports section.

Next, invite the users to Spiff. See [Invite Users to Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_invite.htm&release=264.0.0&type=5 "If your organization isn’t using SSO, you can invite reps to see tier commissions in Salesforce Spiff.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)

Tip If your company uses single sign-on (SSO) for usernames and passwords, your SSO identity provider provides access to Spiff, and you can skip the invitation steps.

#### See Also

- [Considerations for Adding Users in Salesforce Spiff from Multiple Sources](https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_considerations.htm&release=264.0.0&type=5 "Integrating users into Salesforce Spiff from multiple sources can lead to errors and system disruptions due to the creation of multiple user tables. Managing multiple user tables complicates user management, and plan assignments.")
- [User Roles and Permissions in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&release=264.0.0&type=5 "Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.")
- [Adding Salesforce Spiff Users with No Salesforce License](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_salesforce_license.htm&release=264.0.0&type=5 "When you use the Salesforce connector in Salesforce Spiff, you can add Spiff users who don't have a Salesforce license or who don't share your company's email domain.")