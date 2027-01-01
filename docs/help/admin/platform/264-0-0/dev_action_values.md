---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753db557633d316d0e4247eee166d002611149adbe76c14df76c74757ac84402
title: Valid Values for the $Action Global Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dev_action_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dev_action_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a9c7415a34088ee11a55f5305b6e10a95a363bc5a30437b58084f7b4b3eb548
description: All objects support basic actions, such as new, clone, view, edit, list, and delete. The $Action global also references actions available on many standard objects. The values available in your organization may differ depending on the features you enable.
products:
  - Salesforce Platform
release: "264"
---
# Valid Values for the $Action Global Variable

All objects support basic actions, such as new, clone, view, edit, list, and delete. The $Action global also references actions available on many standard objects. The values available in your organization may differ depending on the features you enable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">$Action</samp> global variable available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d28605e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28605e71 ">To create, edit, and delete custom s-controls, formulas, or Visualforce pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28605e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The following table lists the actions you can reference with the $Action global variable and the objects on which you can perform those actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.31578947368421%">
          <col style="width:47.36842105263158%">
          <col style="width:26.31578947368421%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Value</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Description</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Objects</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Accept</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Accept a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ad group</li>

                <li>Case</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Text ad</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Activate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Activate a contract.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contract</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Add</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add a product to a price book.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Product2</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AddCampaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add a member to a campaign.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AddInfluence</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add a campaign to an opportunity's list of influential campaigns.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AddProduct</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add a product to price book.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">OpportunityLineItem</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AddToCampaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add a contact or lead to a campaign.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Contact</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AddToOutlook</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add an event to Microsoft Outlook.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Event</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AdvancedSetup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Launch campaign advanced setup.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AltavistaNews</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Launch <samp class="filepath">www.altavista.com/news/</samp>.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Cancel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Cancel an event.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Event</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CaseSelect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Specify a case for a solution.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Solution</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ChangeOwner</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Change the owner of a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Ad group</li>

                <li>Campaign</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Opportunities</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Text ad</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ChangeStatus</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Change the status of a case.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Case</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ChoosePricebook</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Choose the price book to use.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">OpportunityLineItem</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Clone</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Clone a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ad group</li>

                <li>Asset</li>

                <li>Campaign</li>

                <li>Campaign member</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Text ad</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CloneAsChild</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create a related case with the details of a parent case.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Case</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CloseCase</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Close a case.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Case</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Convert</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create a new account, contact, and opportunity using the information from a
              lead.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Lead</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ConvertLead</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Convert a lead to a campaign member.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign Member</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create_Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create an opportunity based on a campaign member.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign Member</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Decline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Decline an event.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Event</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Delete</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Delete a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ad group</li>

                <li>Asset</li>

                <li>Campaign</li>

                <li>Campaign member</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Opportunity product</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Task</li>

                <li>Text ad</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">DeleteSeries</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Delete a series of events or tasks.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Event</li>

                <li>Task</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">DisableCustomerPortal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Disable a Customer Portal user.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">DisableCustomerPortalAccount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Disable a Customer Portal account.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">DisablePartnerPortal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Disable a Partner Portal user.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">DisablePartnerPortalAccount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Disable a Partner Portal account.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Download</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Download an attachment.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Attachment</li>

                <li>Document</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Edit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Edit a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ad group</li>

                <li>Asset</li>

                <li>Campaign</li>

                <li>Campaign member</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Opportunity product</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Task</li>

                <li>Text ad</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">EditAllProduct</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Edit all products in a price book.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">OpportunityLineItem</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">EnableAsPartner</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Designate an account as a partner account.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">EnablePartnerPortalUser</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enable a contact as a Partner Portal user.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">EnableSelfService</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enable a contact as a Self-Service user.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FindDup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Display duplicate leads.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Lead</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FollowupEvent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create a follow-up event.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Event</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FollowupTask</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create a follow-up task.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Event</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">HooversProfile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Display a Hoovers profile.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">IncludeOffline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Include an account record in Connect Offline.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">GoogleMaps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Plot an address on Google Maps.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Contact</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">GoogleNews</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Display <samp class="filepath">www.google.com/news</samp>.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Contact</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">GoogleSearch</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Display <samp class="filepath">www.google.com</samp>.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Contact</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">List</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">List records of an object.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ad group</li>

                <li>Campaign</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Text ad</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">LogCall</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Log a call.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Activity</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">MailMerge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Generate a mail merge.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Activity</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ManageMembers</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Launch the Manage Members page.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">MassClose</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Close multiple cases.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Case</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Merge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Merge contacts.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">New</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create a new record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Activity</li>

                <li>Ad group</li>

                <li>Asset</li>

                <li>Campaign</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Task</li>

                <li>Text ad</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">NewTask</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create a task.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Task</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">RequestUpdate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Request an update.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Contact</li>

                <li>Activity</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">SelfServSelect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Register a user as a Self Service user.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Solution</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">SendEmail</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Send an email.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Activity</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">SendGmail</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Open a blank email in Gmail.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Contact</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Sort</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Sort products in a price book.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">OpportunityLineItem</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Share</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Share a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Ad group</li>

                <li>Campaign</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Text ad</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Submit for Approval</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Submit a record for approval.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Activity</li>

                <li>Ad group</li>

                <li>Asset</li>

                <li>Campaign</li>

                <li>Campaign member</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Opportunity product</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Task</li>

                <li>Text ad</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tab</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access the tab for an object.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ad group</li>

                <li>Campaign</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Text ad</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">View</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">View a record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Activity</li>

                <li>Ad group</li>

                <li>Asset</li>

                <li>Campaign</li>

                <li>Campaign member</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Event</li>

                <li>Google campaign</li>

                <li>Keyword</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Opportunity product</li>

                <li>Product</li>

                <li>Search phrase</li>

                <li>SFGA version</li>

                <li>Solution</li>

                <li>Text ad</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ViewAllCampaignMembers</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">List all campaign members.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ViewCampaignInfluenceReport</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Display the Campaigns with Influenced Opportunities report.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ViewPartnerPortalUser</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">List all Partner Portal users.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ViewSelfService</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">List all Self-Service users.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">YahooMaps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Plot an address on Yahoo! Maps.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Account</li>

                <li>Contact</li>

                <li>Lead</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">YahooWeather</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Display <samp class="filepath">http://weather.yahoo.com/</samp>.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Global Variables](https://help.salesforce.com/s/articleView?id=platform.dev_understanding_global_variables.htm&release=264.0.0&type=5 "When you work with components such as custom buttons and links, formulas in custom fields, validation rules, flows, processes, and Visualforce pages, you can use special merge fields to reference data in Salesforce.")