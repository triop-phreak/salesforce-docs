---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d767501cbd157b4c8d5fc9e58807de8b2b93f0a5c742185f8dcc1b6473f024e
title: Assign Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff413b0c9317c64c8e3d4a0cc1bfd1f2f761e6981d71d7d2797d4732356f9036
description: You can assign cases to users or queues in various ways.
products:
  - Service Cloud
release: "264"
---
# Assign Cases

You can assign cases to users or queues in various ways.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d20815e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e55 ">To view cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e55 ">Read on cases</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e55 ">To transfer ownership of a case related to an account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e55 ">Read and Assign on the related account</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e55 ">To take ownership of cases from queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e55 ">Edit on cases</td>

          </tr>
        </tbody>
      </table>

- Using an Assignment Rule for Web-to-Case, Email-to-Case, or On-Demand Email-to-Case
    
    In Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, web- and email-generated cases are automatically assigned to users or queues based on criteria in your active case assignment rule.
    
    Cases that do not match the assignment rule criteria are automatically assigned to the Default Case Owner specified in the Support Settings.
- Using an Assignment Rule when Creating or Editing a Case
    
    In Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, when creating or editing a case, you can check a box to assign the case automatically using your active case assignment rule. An email is automatically sent to the new owner if your administrator specified an email template in the matching rule entry. If you want this checkbox to be selected by default, your administrator can modify the appropriate page layout. If necessary, your administrator can edit the page layout to hide the assignment checkbox but still force case assignment rules.
- Changing Ownership of Multiple Cases (administrators only)
    
    From any case list page, an administrator, or a user with the Manage Cases permission, can manually assign one or more cases to a single user or queue. In addition, when a case is related to an account, the administrator or user must have Read and Assign permissions on the account.
- Taking Cases from a Queue
    
    To take ownership of cases in a queue, go to the queue list view, check the box next to one or more cases, and click **Accept**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note The org-wide sharing model for an object determines the access users have to that object’s records in queues:
    
    Public Read/Write/Transfer
    
    Users can view and take ownership of records from any queue.
    
    Public Read/Write or Public Read Only
    
    Users can view any queue but only take ownership of records from queues of which they’re a member or, depending on sharing settings, if they’re higher in the role or territory hierarchy than a queue member.
    
    Private
    
    Users can only view and accept records from queues of which they’re a member or, depending on sharing settings, if they’re higher in the role or territory hierarchy than a queue member.
    
    Regardless of the sharing model, users must have the “Edit” permission to take ownership of records in queues of which they’re a member. Salesforce admins, users with the “Modify All Records” object-level permission for Cases or Leads, and users with the “Modify All Data” permission, can view and take records from any Case or Lead queue regardless of their membership in the queue.
- Changing Ownership of One Case
    
    To transfer a single case you own or have read/write privileges to, click **Change** next to the Case Owner field on the case detail page, and specify a user, partner user, or queue. Make sure that the new owner has the “Read” permission on cases. The **Change** link displays only on the detail page, not the edit page.
    
    In Group, Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, check the Send Notification Email box to automatically send an email to the new case owner.
- Creating a Case Manually (default assignment)
    
    When you create a case from the Cases tab, you are automatically listed as the case owner, unless the assignment rule checkbox is displayed and you select it to enable the assignment rule. If it’s selected by default, you can override the assignment rule and assign yourself as the owner by deselecting the checkbox.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note You can use case assignment rules in Experience Builder sites if your cases are created using the **New** button on top of the Record List component (when mapped to cases). Case assignment rules aren’t supported in Experience Builder site cases made using the Create Case Form, Create Record Button, or Contact Support & Ask Button components.

You can assign users with a Partner Community license to a case queue.

#### See Also

- [Guidelines for Working with Cases](https://help.salesforce.com/s/articleView?id=service.cases_edit.htm&release=264.0.0&type=5 "A case is a customer question or feedback, and the customizations and features set up by your admin determine the fields and related lists you see on a case. Learn how you can get the most out of working with cases.")
- [Update Multiple Cases](https://help.salesforce.com/s/articleView?id=service.cases_massaction.htm&release=264.0.0&type=5 "From any case list page, administrators can “mass update” multiple cases at once. From any queue list view, users can take ownership of one or more cases if they are a member of that queue, if they are higher in the role or territory hierarchy than a queue member, or if the organization’s default sharing for cases is Public Read/Write/Transfer.")