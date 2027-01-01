---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee4743f4e049f3f8d24183154ae57fac01630f6c3f07763b9f592d52c341d878
title: Archive Component Restriction Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_widget_restriction_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_widget_restriction_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75c610b4e9d9f888a0b46a247d2a2c6deca9d98c51e07c7d667d74355c0ce820
description: Control end-user visibility in Salesforce of specific archived records according to object sharing tables in the Archive app. Applicable to Archive Single Objects and Archive Multiple Objects components.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Archive Component Restriction Rules

Control end-user visibility in Salesforce of specific archived records according to object sharing tables in the Archive app. Applicable to Archive Single Objects and Archive Multiple Objects components.

When applied, a restriction rule dictates how records are shared or restricted in your org. This information is stored and managed in the object sharing tables, which track the access levels and permissions granted to users or groups for specific records or objects based on the rules that you defined.

Only when object sharing is set to private can you enforce record-level access to the archived records on the component.

To view and check your sharing settings, go to Sharing Settings under Setup.

Similar to Salesforce's restriction rules, users logged into Archive can access records that were shared according to sharing rules. Access to archived records is restricted only according to the sharing rules applied to those records. When the Archive component is enabled, the records available on the component are only the records that respect the sharing rules.

The Archive Override Widget Sharing Rules permission enables system admins to access all archived records and ignore the component restriction rules. We recommend adding this permission set to `Admins Only`.

When the record owner is a public group, Archive supports these sharing rule types.

- Queues
- Roles
- Roles and Internal Subordinates

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Archive supports up to five levels of nesting for roles and groups. Any levels beneath the fifth are ignored.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Verify that the Exclude Share Objects feature, under Archive Settings, is turned off.

1. From the Component Search Restriction Rules setting tab in Search under Archive Settings, click **+Add Object** to open the dropdown list of available objects to apply a restriction.
    
    If the object you want doesn't show up in the list, verify that the object has been archived.
2. Select the object to share. For example, Case Share.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note You can click **Delete** to change your selection. This feature is only available before clicking **Submit All**.
3. Click **Add Object**.
    
    You can add up to 5 objects.
4. Click **Submit All**.
    
    This message appears: "You are applying restrictions to your organization's access to this object. The restrictions limit access according to the object sharing table."
5. Click **Confirm**.
    
    A banner appears at the start of the process and disappears after the new request has been processed. The process can take up to 30 minutes.

The table shows these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192588e163">Field</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192588e166">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e163 ">API Name</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e166 ">Obejct API name</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e163 ">End Date</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e166 ">When the recalculation was completed and the restriction was
                applied</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e163 ">Object Name</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e166 ">Object label name</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e163 ">Start Date</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e166 ">First recalculation of access restriction</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e163 ">Status</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192588e166 ">
                <p>Default value is <code>Processing</code>. Value changes to
                  <code>Active</code> upon completion.
                </p>
                <p style="margin-bottom:0;">Status can be
                  deleted.</p>
              </td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note After an object sharing table is selected and submitted, you aren’t able to select another object to share. A banner appears that you’ve reached the limit of Archive Component Restriction Rules.

- **[Archive Component Restriction Rules Q&A](https://help.salesforce.com/s/articleView?id=xcloud.archive_widget_restriction_rules.htm&release=264.0.0&type=5)**  
    Common issues for configuring and troubleshooting Archive Component Restriction Rules in the Archive app.

## Archive Component Restriction Rules Q&A

Common issues for configuring and troubleshooting Archive Component Restriction Rules in the Archive app.

Q: As a system admin, I've restricted component access for end users to Case Share, and now I can't see the archived Cases on the component, only through Archive Search. Is this a bug?

A: No. The new restriction only respects the object sharing table. Archive Search doesn't respect Sharing Rules.

Q: As a system admin, how can I view archived records after I restricted access for Case Share?

A: All the archived records are viewable through Archive Search. Alternatively, you can assign the Archive Override Widget Sharing Rules permission set.

Q: How do I add Sharing Settings to Case children when their Organization-Wide Defaults (OWD) is Controlled by Parent?

A: You can't add sharing to the Case children. To enforce record-level-access on this object, restrict access to the Case object via the Sharing Settings. Access to child records is according to their root Case.

Q: If I add Sharing Settings on the Case, and then add new sharing rules, does this impact the archived record access?

A: No. The archived record access is controlled by the Case Share table that was archived with that record.

Q: I'm a newly onboarded customer. I added a new policy on Case, and I want to restrict Access for Case. Why don't I see the Case in the sharing object list?

A: There are three possible reasons that Case doesn't appear in the sharing object list.

- The object Sharing Settings aren't set to private, and there are no Sharing Rules in Salesforce before archiving the Case record.
- You excluded sharing in Exclude Share Objects under Archive Settings.
- The Case policy hasn't run yet. To confirm this, go to the Activities tab.

Q: Can I remove the limitation for the Sharing Settings?

A: Yes. This change is immediate. No recalculation is required.

Q: Can I change the object sharing table?

A: When an object has been submitted, it isn't possible to make changes.

Q: I saved the Case share in the Search Settings. Does the recalculation impact my current OWD for Case sharing?

A: No. the recalculation is an Archive internal process and has no impact on the OWD.

Q: I added the Archive Component Restriction Rule to the Case Share. Then I unarchived a Case. What would be the Sharing Rules of the newly created record?

A: When a record is unarchived, it's added to your org with its current sharing configuration. In this example, a new Case is added according to the current Salesforce OWD Sharing Settings of the Case object.

Q: When the queue is record owner, do all users in the queue have access to that record?

A: Yes.

Q: I've assigned a component restriction rule, but end users can still access records outside their permission set. What do I check to resolve this issue?

A: Verify that the user doesn't have these permission sets or profiles assigned.

- Archive Override Widget Sharing Rules permission set
- Archive Admin permission set
- System Admin profile, or any other custom administrative profile

#### See Also

- [Restriction Rules](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule.htm&language=en_US)