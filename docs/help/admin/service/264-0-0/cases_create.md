---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3333720d9406b7600a007e9a2e22a02f1575c2e0fa37bd83c7f92f4903aa1123
title: Create Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635fa3ddab281ca80454a11861970357a9614d2da91d4fa919a3e28c7665ecbe
description: Create and open cases to track customer issues. You can clone a case and search for other cases before opening one. Your organization can even use Web-to-Case or Email-to-Case to create cases from customer logged issues.
products:
  - Service Cloud
release: "264"
---
# Create Cases

Create and open cases to track customer issues. You can clone a case and search for other cases before opening one. Your organization can even use Web-to-Case or Email-to-Case to create cases from customer logged issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105861e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105861e55 ">To view cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105861e55 ">Read on cases</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105861e55 ">To create cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105861e55 ">Create on cases</td>

          </tr>
        </tbody>
      </table>

You can create or update cases only for contacts that are eligible to receive customer support. For how to find out if a contact is eligible, or if a service contract includes an entitlement, see [Verify Entitlements](https://help.salesforce.com/s/articleView?id=service.entitlements_verifying.htm&release=264.0.0&type=5 "Each entitlement in Salesforce is associated with a specific account. Verify that a customer is entitled to customer support before you create or update a case or work order.").

- Your admin can set up Web-to-Case and either Email-to-Case or On-Demand Email-to-Case to automatically capture cases from your website and customer emails.
- Your customers can log their own cases from an Experience Cloud site, Customer Portal, Self-Service portal, or Chatter Answers.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.
- You can create cases manually from the Cases tab, the Cases related list, or, depending on your org’s settings, in the feed on record detail pages.
- If you have an answers site, you can escalate an unanswered or problematic question into a new case.

1. Use Search to find the individual’s account and then locate the contact in the Contacts related list. If the contact doesn’t exist, create a contact for that account.
2. Click **New** in the Cases related list of the contact.
    
    If your org uses record types, you might be prompted to choose a Record Type when creating a case. Different record types can have different fields and different picklist values.
3. Enter information for the case.
    
    When you enter or select a contact for the Contact Name field, the Account Name field defaults to the account associated with the contact when you save the case. To choose a different account for the Account Name field, Lightning users can click the **X** on the default account and enter the desired one in the search box.
4. To associate the case with an asset in Salesforce Classic:
    1. Click the **Asset** lookup icon. Initially, the asset lookup lists all assets for the selected contact. Enter search criteria and click **Go!** to refine this list.
    2. Select an asset from the assets listed to associate it with the case.
    3. If you do not find a matching asset, click **New** to create a asset from the lookup dialog and associate it with the new case. The **New** button displays if your org has enabled Quick Create and you have the “Create” permission on assets.
    4. To associate the new asset with a product, enter your product search criteria and click **Go!** or select a product from the list of matches. Click **Skip** if you do not want to associate the asset with a product.
    5. Enter the asset details and click **Save**.
5. Click **Save**, or click **Save & New** to save the case and create another. Alternatively, click **Save & Close** to save and close the case immediately. This action sets the Closed When Created field on the case, which indicates that the case was closed during creation.
6. If your org settings allow it, you can associate the case with another case by typing the case number of the parent in the Parent Case field. Alternatively, you can click the lookup icon to search for a case's case number.
    
    When a case is associated with a parent case, it signifies a relationship between cases. The relationship can be a grouping of similar cases for easy tracking, or a division of one case into multiple cases for various users to resolve. When viewing a case, Lightning users can create and associate a child case at any time by clicking **New Child Case** in the Feed tab
    
    .
7. You can also set who sees the case and, depending on how your org is configured, you can:
    
    - Prevent a case from appearing in the Self-Service portal by deselecting Visible in Self-Service Portal.
    - Automatically send an email to the contact indicating that the case was created, select Send notification email to contact.
    - Automatically assign the case using your org's active assignment rule by clicking Assign using active assignment rules.
        
        If Assign using active assignment rules is selected and no assignment rule criterion is met, the case is assigned to the Default Case Owner. If this setting isn’t active, you are assigned as the owner. If Assign using active assignment rules is selected by default and you deselect it, you override your org’s default assignment rules and you’re assigned as the owner.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note When you save a newly created case with an active assignment rule, the record type of the case can change, depending on how your admin configured assignment rules.

If your org uses divisions, the division of a new case is automatically set to the division of the related contact.

#### See Also

- [Clone Cases](https://help.salesforce.com/s/articleView?id=service.cases_clone.htm&release=264.0.0&type=5 "Clone a case to generate a new case using information from the existing case.")
- [Case Fields](https://help.salesforce.com/s/articleView?id=service.cases_fields.htm&release=264.0.0&type=5 "Case records contain information about the case progress and its associated records.")
- [Solve Cases](https://help.salesforce.com/s/articleView?id=service.solving_cases.htm&release=264.0.0&type=5 "Find an article or solution that answers the customer’s question.")