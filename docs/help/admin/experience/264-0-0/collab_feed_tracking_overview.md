---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d59d4d46b1a7794b71bffb8636ce5fcc144236795966e58d2c88ec56eeec962
title: Feed Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_tracking_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c6f70d87175819bba4878663e4327fe937988c5159d44b60e8e65ae49239c4f
description: "Feed tracking detects changes to tracked record fields and posts them as updates in the What I Follow feed. Users who follow a record see those updates in their view of What I Follow, with one exception: Updates that users make themselves aren’t posted to What I Follow. Users can see those updates in their profile feeds."
products:
  - Experiences
release: "264"
---
# Feed Tracking

Feed tracking detects changes to tracked record fields and posts them as updates in the What I Follow feed. Users who follow a record see those updates in their view of What I Follow, with one exception: Updates that users make themselves aren’t posted to What I Follow. Users can see those updates in their profile feeds.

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
              Developer Edition and, for an extra cost, in Enterprise, Performance, and Unlimited
              Editions.</p>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10249e91">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10249e91 ">To select the fields to track:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10249e91 ">“Customize Application”</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10249e91 ">To view the field tracking setup page:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10249e91 ">“View Setup and Configuration”</td>

        </tr>
      </tbody>
    </table>

Feed tracking is available for record fields. You can configure feed tracking for users, Chatter groups, topics, custom objects, external objects, and the following standard objects: accounts, knowledge articles, assets, campaigns, cases, contacts, contracts, dashboards, events, leads, opportunities, products, reports, solutions, and tasks.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)

Important In Lightning Experience, most object records don't show a Chatter tab unless Feed Tracking is enabled for the object. Exceptions include Group, Site, and User objects.

Sharing rules and field-level security determine the visibility of record changes in Chatter feeds. To see changes to a record in their feeds, users must have access to the record.

These objects and fields are tracked by default.

- Account: Account Name, Account Owner
- Case: Case Owner, Priority, Status
- Chatter Group: Allow Customers, Description, Group Access, Information Body, Information Title, Name, Owner Name
- Contact: Account Name, Contact Owner, Name
- Lead: Lead Owner, Lead Status, Name
- Opportunity: Amount, Close Date, Opportunity Name, Opportunity Owner, Stage
- Topic: Description
- User: About Me, Address, Email, Manager, Phone, Title

Salesforce deletes up to 20,000 tracked feed updates per week, as long as the updates are older than 45 days and have no likes or comments. Tracked feed updates for Case records aren’t removed. Updates to Case records are retained for audit and compliance purposes. If auditing is enabled for a tracked field, the tracking field audit history is still available.

Reports on feed activities don’t include information about system-generated posts.

Tracked changes in a feed can be bundled together for quick and easy reading. This image shows two change notifications bundled together. On this record, Bat Chad changed the values for the Product Owner and QA Engineer fields.

![Tracked changes clumped together in a feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/collab_feed_clump.png)

- **[Customize Chatter Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&release=264.0.0&type=5)**  
    When you enable feed tracking for objects and records, users see updates for the objects and records that they follow in their What I Follow feed. Many objects and fields are tracked by default, but you can further customize feed tracking to include or exclude specific objects and fields.
- **[Enable Feed Updates for Related Records](https://help.salesforce.com/s/articleView?id=experience.enabling_feed_items_for_related_records.htm&release=264.0.0&type=5)**  
    Show feed updates on a record’s detail page whenever someone creates related records. Feed updates for related records let you track the creation of related records from the parent record.
- **[Feed Tracking Limitations](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_limits.htm&release=264.0.0&type=5)**  
    Here are some limitations on tracking objects, fields, and topics.
- **[Feed Tracked Change Bundles](https://help.salesforce.com/s/articleView?id=experience.collab_feed_clumping.htm&release=264.0.0&type=5)**  
    We save you time and space in your feeds by bundling multiple feed tracked change updates into a quick-reference list. Bundles are collections of feed tracked change items that you see in feeds. You can see bundles in your browser. In Salesforce for Android and Salesforce for iOS, bundles appear only in record feeds.

#### See Also

- [Chatter Settings](https://help.salesforce.com/s/articleView?id=experience.collab_enable.htm&release=264.0.0&type=5 "Configure various Chatter features and customize the Chatter experience for your users on the Chatter Settings page in Setup.")
- [Feed Tracked Change Bundles](https://help.salesforce.com/s/articleView?id=experience.collab_feed_clumping.htm&release=264.0.0&type=5 "We save you time and space in your feeds by bundling multiple feed tracked change updates into a quick-reference list. Bundles are collections of feed tracked change items that you see in feeds. You can see bundles in your browser. In Salesforce for Android and Salesforce for iOS, bundles appear only in record feeds.")