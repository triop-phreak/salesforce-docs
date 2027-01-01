---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ad83448d232dd2138d3cc3bef545fd2adce2171edb034a672c3051f19b53eb8
title: Verify the Configured Eligibility Rules for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_verify_the_configured_eligibility_rules_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_verify_the_configured_eligibility_rules_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17291bfcd2b89c731e89b31ae0da361575f43af81e992326f5716008b7e872ec
description: Verify if the eligibility rules that you set for qualifying the service process products for your users and customers work as expected.
products:
  - Financial Services
release: "264"
---
# Verify the Configured Eligibility Rules for Service Processes

Verify if the eligibility rules that you set for qualifying the service process products for your users and customers work as expected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d357640e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">To add or edit picklists</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">To edit records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">Edit on the object for the kind of record you’re editing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">To enable users to view eligible service process products in the Action
              Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d357640e72 ">
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p>Product Catalog Management
                Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create standard users.
    
    Create the users for whom you want to qualify the service process products. When these users go to the Action Launcher component on a record details page of a Person Account and search for service process products, then only the service process products that they’re qualified for are shown. In this example, create two users with service agent profiles. For one user, assign retail banking dept as the department. And for the other user, assign wealth management dept as the department.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click **New User**.
    3. Enter the user’s name and email address and a unique username in the form of an email address.
        
        By default, the username is the same as the email address.
    4. Select a user license.
        
        The user license determines the profiles that are available for the user.
    5. Select **Service Agent** as the profile.
    6. Enter retail banking dept as the department.
    7. Save your changes.
    8. Similarly, create another user with the service agent profile and wealth management dept as the department.
    9. Save your changes.
2. Add the required picklist values for the Rating field on the Account object.
    1. From the object management settings for accounts, go to Fields and Relationships.
    2. In the Quick Find box, enter Rating, and then select **Rating**.
    3. In the Account Rating Picklist Values section, add the Gold, Silver, and Bronze values to the picklist.
        
        ![rating picklist values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/rating_picklist_values.png)
    4. To add the new value to the picklist values for a particular record type, select the record type.
    5. Save your changes.
    6. Activate the picklist values.
3. Update the customer rating for a Person Account.
    1. On the record page of a Person Account, click **Edit**.
    2. Update the value of the Rating field to Gold.
4. View service process products that are qualified for the service agent who is assigned to the retail banking dept department.
    1. Log in as the user or the service agent who is assigned to the retail banking dept department.
    2. Go to the record details page of a Person Account account whose rating is Gold.
    3. In the Action Launcher component, search for service process products.
        
        When you search, only the Fee Reversal, Temporary Credit Limit Increase, and Update Profile service process products are shown.
    4. Update the value of the Rating field to Silver, and then reload the account page.
    5. In the Action Launcher component, search for service process products.
        
        When you search, only the Fee Reversal and Update Profile service process products are shown.
5. View service process products that are qualified for the service agent who is assigned to the wealth management dept department.
    1. Log in as the user or the service agent who is assigned to the wealth management dept department.
    2. Go to the record details page of a Person Account account whose rating is Silver.
    3. In the Action Launcher component, search for service process products.
        
        When you search, only the Manage Standing Instructions and Update Profile service process products are shown.
    4. Update the value of the Rating field to Bronze, and then reload the account page.
    5. In the Action Launcher component, search for service process products.
        
        When you search, only the Update Profile service process product is shown.

#### See Also

- [Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5&language=en_US)
- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)
- [Update Records](https://help.salesforce.com/s/articleView?id=xcloud.basics_editing_records.htm&type=5&language=en_US)