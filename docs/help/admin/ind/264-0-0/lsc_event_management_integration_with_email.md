---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28e75e438d6dfb46b9d23feb35a524ec04ee3143a122c8be2ae4e5f1ce5f999
title: Integration with Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_integration_with_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 609b4c8a85e56c2c85a2fd62fd49856823da88c2a9acdb797f48db5c89e03e93
description: To get started with event management email integration, complete the prerequisite tasks.
products:
  - Life Sciences
release: "264"
---
# Integration with Email

To get started with event management email integration, complete the prerequisite tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Prerequisites for Email Integration

- Make sure that the user is assigned to the same territory that the managed event is part of. The territory must also be active.
- Add dynamic picklist values for the Subject Material Template’s Template Type field, such as EmailTemplate.
- Add the Life Science Email Template Snapshot related list to the Life Science Email Template object’s page layout.
- Add the Files related list to the Life Science Email Template Snapshot object’s page layout.
- The managed event must have participants added to it.
- Create a Subject record. Make sure the usage type is Managed Event.
- Create a Subject Assignment record.
- Add [ZIP files](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_zip_files.htm&release=264.0.0&type=5 "Create a ZIP file that contains email template data. In Life Sciences Customer Engagement, admins upload these ZIP files to create and share email templates with field users.") to the email template. Each template version must have an HTML file and a thumbnail. For more information on what you can include in the ZIP files, see [Dynamic Capabilities for Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_dynamic_capabilities.htm&release=264.0.0&type=5 "Life Sciences Customer Engagement uses a Mustache template processor to process and display dynamic content in email templates. Before a page loads, data is collected as a JSON string and fed into the Mustache template processor, which uses it to fill in the content placeholders in the email template. In the Send Email window, users see the populated email template.").
    
    Use the following values as an example to create an HTML file.
    
    | Field | Value |
    | --- | --- |
    | Title | index |
    | PathOnClient | index.html |
    | FileType | HTML |
    | Content | The HTML body |
    
    Use the following values as an example to create a JPG file.
    
    | Field | Value |
    | --- | --- |
    | Title | thumbnail |
    | PathOnClient | thumbnail.jpg |
    | FileType | JPG |
    | Content | Any JPG image |

**Merge Variables in the HTML File**

When you send an email to a participant, the record data is populated dynamically via merge variables in the HTML file.

Merge variables are stand-in tokens embedded in email templates that get replaced with actual data at run time.

Learn more about merge variables and their usage in Event Management.

- By default, any standard or custom field on the Managed Event, Account, User, and User Additional Info objects can be used as a merge variable.
- For Event Management to auto-populate the record data, the user must have access to the field in the variable, and the field must have a value.
- The merge variable must follow the mustache token syntax (double curly braces): {{object.fieldname}}, in lower case.
- Use the following merge variables as examples to draft your own.
    - Managed Event: {{mngevent.name}}, {{mngevent.status}}
    - Account (recipient): {{recipient.firstname}}, {{recipient.lastname}}
    - User (sender): {{sender.name}}, {{sender.email}}
    - User Additional Info (a related object): {{sender.useradditionalinfo.fieldname}}

For more information, see [Supported Attributes in Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_attributes.htm&release=264.0.0&type=5 "By using Mustache variables, you can access Life Sciences attributes dynamically from an email template.")

## Create an Email Template

To configure email templates and template versions, create a Life Science Email Template record, and an associated Life Science Email Template Snapshot record. Then, add the ZIP files to complete your email template setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77728e284">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77728e284 ">To create an email template:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77728e284 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. Create an email template.
    
    Make sure the Send Consent Acknowledgment checkbox is unselected.
    
    1. From the App Launcher, find and select **Life Science Email Templates**.
    2. Click **New**.
    3. Enter a name for the email template.
    4. Select **Active**.
    5. Enter an effective start date and end date.
    6. Save your changes.
2. Create an associated template version.
    1. Go to the related list of the Life Science Email Template record.
    2. In the Life Science Email Template Snapshot, click **New**.
    3. Make sure that the record selected in the Email Template field is the Life Science Email Template record that you’re adding the version for.
    4. In Status, select **Active**.
    5. Enter a version number.
    6. Select the date on which the version is active.
    7. Enter an email subject, such as, Invitation for Diabetes Management Event.
    8. In File Identifier, enter a keyword to match the content file, such as index.
    9. Save your changes.
    10. Click the record you created.
3. Attach files to the email template. Add an HTML file for the email body, and a JPG file for the thumbnail.
    1. Go to the related list of the Life Science Email Template Snapshot record.
    2. In the Files section, click Upload Files.
    3. Add a file to share.
    4. Save your changes.

## Create a Subject Material Template for Emails

Associate a managed event subject with an email template. This object is a junction between the Subject and the Life Science Email Template objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77728e522">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77728e522 ">To create a subject material template:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77728e522 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Subject Material Templates**.
2. Click **New**.
3. Enter a name for the subject material template.
4. Select the managed event subject you want to associate with an email template.
5. For Template Type, select the value that represents email templates.
6. For Template Reference, select Life Science Email Template, and then select a corresponding record.
7. Save your changes.

#### See Also

- [Manage Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_manage_templates.htm&release=264.0.0&type=5 "Create and manage the email templates that you want your sales reps to use in the field. Link email templates and their fragments to specific products or align them with specific territories so that they’re available to the right users.")
- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Post-Approval Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5 "After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.")