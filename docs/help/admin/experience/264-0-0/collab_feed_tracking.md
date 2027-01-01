---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6793799a429b39beaa9f90624fa62b646fb6e1ca059486d8780e1df64ad560e
title: Customize Chatter Feed Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9abde72d6e6ab67b860a4f08cb43368b19cf1a94a99ad37aa91dd8568ce8463
description: When you enable feed tracking for objects and records, users see updates for the objects and records that they follow in their What I Follow feed. Many objects and fields are tracked by default, but you can further customize feed tracking to include or exclude specific objects and fields.
products:
  - Experiences
release: "264"
---
# Customize Chatter Feed Tracking

When you enable feed tracking for objects and records, users see updates for the objects and records that they follow in their What I Follow feed. Many objects and fields are tracked by default, but you can further customize feed tracking to include or exclude specific objects and fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>,
                <strong>Developer</strong>, and <strong>Database.com</strong> Editions
              </p>
              <p>The Account, Case, Contact,
                Lead, Opportunity, and User objects aren’t available in
                <strong>Database.com</strong>.
              </p>
              <p style="margin-bottom:0;">Salesforce Connect external objects are available in
                Developer Edition and, for an extra cost, in Enterprise, Performance, and
                Unlimited Editions.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12133e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12133e93 ">To customize fields tracked in feeds:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12133e93 ">“Customize Application”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12133e93 ">To view the feed tracking setup page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12133e93 ">“View Setup and Configuration”</td>

          </tr>
        </tbody>
      </table>

You can configure feed tracking for users, Chatter groups, topics, custom objects, and external objects. You can also set up feed tracking for the following standard objects:

- accounts
- article types
- assets
- campaigns
- cases
- contacts
- contracts
- dashboards
- events
- leads
- opportunities
- products
- reports
- solutions
- tasks

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note In Lightning Experience, most objects don't show a Chatter tab unless feed tracking is enabled for the object. The only exceptions are Group, Site, and User objects. The What I Follow feed shows updates to the tracked fields on the people and objects that a user follows. There’s one exception. Updates that report a user’s own changes to a tracked field appear in the user’s profile feed, but not in What I Follow.

1. From Setup, enter Feed Tracking in the Quick Find box, then select **Feed Tracking**.
2. Select an object.
3. Select Enable Feed Tracking.
    
    You must have the required user permissions to see the Enable Feed Tracking checkbox.
4. Select up to 20 of the object’s fields to track.
    
    You can’t select fields for external objects or article types. These standard field types can't be tracked:
    
    - Auto-number, formula, and roll-up summary fields
    - Encrypted and read-only system fields
    - The Expected Revenue field on opportunities
    - The Solution Title and Solution Details fields on solutions. These fields appear only for translated solutions in organizations with multilingual solutions enabled
5. If you have actions in the publisher enabled, you see the All Related Objects option. To show feed items when related objects are created, select this checkbox.
    
    To enable actions in the publisher, in the Setup Quick Find box, enter Chatter, and select Chatter Settings. Under Actions in the Publisher, select Enable Actions in the Publisher.
6. Save your changes.
    
    When a value in a tracked field changes, users see a notification about the change in the appropriate feed.

#### See Also

- [Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_overview.htm&release=264.0.0&type=5 "Feed tracking detects changes to tracked record fields and posts them as updates in the What I Follow feed. Users who follow a record see those updates in their view of What I Follow, with one exception: Updates that users make themselves aren’t posted to What I Follow. Users can see those updates in their profile feeds.")